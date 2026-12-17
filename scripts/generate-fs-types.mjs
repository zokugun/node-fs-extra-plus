import ts from 'typescript';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const currentTypesPath = join(root, 'node_modules/@types/node/fs.d.ts');
const outputPath = join(root, 'src/types/fs.d.ts');
const generatedMarker = '// Generated declarations: do not edit below this line.';

if (!existsSync(currentTypesPath)) {
	throw new Error(`Could not find ${currentTypesPath}. Install the project dependencies first.`);
}

const temp = mkdtempSync(join(tmpdir(), 'fs-extra-plus-node-types-'));

try {
	const npmArgs = ['pack', '@types/node@18', '--pack-destination', temp, '--json'];
	const npmResult = process.env.npm_execpath
		? execFileSync(process.execPath, [process.env.npm_execpath, ...npmArgs], { cwd: temp, encoding: 'utf8' })
		: execFileSync('npm', npmArgs, { cwd: temp, encoding: 'utf8' });
	const tarball = join(temp, JSON.parse(npmResult)[0].filename);
	const archiveFiles = execFileSync('tar', ['-tzf', tarball], { encoding: 'utf8' }).trim().split('\n');
	const baselinePath = archiveFiles.find(path => /^node v18\..*\/fs\.d\.ts$/.test(path));

	if (!baselinePath) {
		throw new Error('Could not find fs.d.ts in the downloaded @types/node@18 package.');
	}

	const baselineText = execFileSync('tar', ['-xOf', tarball, baselinePath], { encoding: 'utf8' });
	const currentText = readFileSync(currentTypesPath, 'utf8');
	const existingText = readFileSync(outputPath, 'utf8');
	const current = parseFsModule(currentText, currentTypesPath);
	const baseline = parseFsModule(baselineText, '@types/node@18/fs.d.ts');
	const existing = parseFsModule(existingText, outputPath);
	const markerPosition = existingText.indexOf(generatedMarker);
	const manualDeclarations = existing.statements.filter(statement =>
		!ts.isImportDeclaration(statement) && (markerPosition < 0 || statement.getStart(existing.sourceFile) < markerPosition),
	);
	const additions = getAdditions(current, baseline, manualDeclarations);
	const imports = getRequiredImports(current, [...manualDeclarations, ...additions]);
	const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
	const body = [
		...imports.map(statement => printer.printNode(ts.EmitHint.Unspecified, statement, current.sourceFile)),
		...manualDeclarations.map(statement => printer.printNode(ts.EmitHint.Unspecified, statement, existing.sourceFile)),
		generatedMarker,
		...additions.map(statement => printer.printNode(ts.EmitHint.Unspecified, statement, current.sourceFile)),
	].filter(Boolean).join('\n\n');

	writeFileSync(outputPath, `declare module "fs" {\n${indent(body)}\n}\n`);
	console.log(`Generated ${outputPath} from @types/node and the @types/node@18 baseline.`);
} finally {
	rmSync(temp, { recursive: true, force: true });
}

function parseFsModule(text, fileName) {
	const sourceFile = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true);
	const declaration = sourceFile.statements.find(statement =>
		ts.isModuleDeclaration(statement) && statement.name.text === 'fs',
	);

	if (!declaration || !declaration.body || !ts.isModuleBlock(declaration.body)) {
		throw new Error(`Could not find the fs module declaration in ${fileName}.`);
	}

	return {
		sourceFile,
		statements: declaration.body.statements,
	};
}

function getAdditions(current, baseline, manualDeclarations) {
	const existingGroups = new Map();

	for (const statement of [...baseline.statements, ...manualDeclarations]) {
		for (const name of getDeclaredNames(statement)) {
			const group = existingGroups.get(name) ?? [];
			group.push(statement);
			existingGroups.set(name, group);
		}
	}

	const printer = ts.createPrinter({ removeComments: true });
	const additions = [];

	for (const statement of current.statements) {
		if (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) {
			continue;
		}

		const names = getDeclaredNames(statement);
		if (names.length === 0) {
			continue;
		}

		if (ts.isVariableStatement(statement)) {
			const declarations = statement.declarationList.declarations.filter(declaration =>
				!existingGroups.has(declaration.name.getText(current.sourceFile)),
			);
			if (declarations.length > 0) {
				additions.push(ts.factory.updateVariableStatement(
					statement,
					statement.modifiers,
					ts.factory.updateVariableDeclarationList(statement.declarationList, declarations),
				));
			}
			continue;
		}

		const name = names[0];
		const existing = existingGroups.get(name) ?? [];

		if (ts.isInterfaceDeclaration(statement)) {
			const existingInterfaces = existing.filter(ts.isInterfaceDeclaration);
			if (existingInterfaces.length === 0) {
				additions.push(statement);
				continue;
			}

			const knownMembers = new Set(existingInterfaces.flatMap(declaration =>
				declaration.members.map(member => printer.printNode(
					ts.EmitHint.Unspecified,
					member,
					declaration.getSourceFile(),
				)),
			));
			const members = statement.members.filter(member => {
				const signature = printer.printNode(ts.EmitHint.Unspecified, member, current.sourceFile);
				if (knownMembers.has(signature)) {
					return false;
				}
				knownMembers.add(signature);
				return true;
			});

			if (members.length > 0) {
				additions.push(ts.factory.updateInterfaceDeclaration(
					statement,
					statement.modifiers,
					statement.name,
					statement.typeParameters,
					statement.heritageClauses,
					members,
				));
			}
			continue;
		}

		if (ts.isTypeAliasDeclaration(statement) && existing.length === 0) {
			additions.push(statement);
		}
	}

	return additions;
}

function getRequiredImports(current, declarations) {
	const referencedNames = new Set();
	for (const declaration of declarations) {
		visitIdentifiers(declaration, identifier => referencedNames.add(identifier.text));
	}

	const imports = [];
	for (const statement of current.statements.filter(ts.isImportDeclaration)) {
		const clause = statement.importClause;
		if (!clause) {
			imports.push(statement);
			continue;
		}

		const defaultImport = clause.name && referencedNames.has(clause.name.text) ? clause.name : undefined;
		let bindings = clause.namedBindings;

		if (bindings && ts.isNamespaceImport(bindings) && !referencedNames.has(bindings.name.text)) {
			bindings = undefined;
		} else if (bindings && ts.isNamedImports(bindings)) {
			const elements = bindings.elements.filter(element =>
				referencedNames.has(element.name.text),
			);
			bindings = elements.length > 0 ? ts.factory.updateNamedImports(bindings, elements) : undefined;
		}

		if (!defaultImport && !bindings) {
			continue;
		}

		const importClause = ts.factory.updateImportClause(clause, clause.isTypeOnly, defaultImport, bindings);
		imports.push(ts.factory.updateImportDeclaration(
			statement,
			statement.modifiers,
			importClause,
			statement.moduleSpecifier,
			statement.attributes,
		));
	}

	return imports;
}

function getDeclaredNames(statement) {
	if (ts.isVariableStatement(statement)) {
		return statement.declarationList.declarations.map(declaration => declaration.name.getText());
	}

	if (
		ts.isInterfaceDeclaration(statement)
		|| ts.isTypeAliasDeclaration(statement)
		|| ts.isFunctionDeclaration(statement)
		|| ts.isClassDeclaration(statement)
		|| ts.isEnumDeclaration(statement)
		|| ts.isModuleDeclaration(statement)
	) {
		return statement.name ? [statement.name.text] : [];
	}

	return [];
}

function visitIdentifiers(node, callback) {
	if (ts.isIdentifier(node)) {
		callback(node);
	}
	ts.forEachChild(node, child => visitIdentifiers(child, callback));
}

function indent(text) {
	return text.split('\n').map(line => `\t${line}`).join('\n');
}
