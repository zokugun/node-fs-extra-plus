export function isNormalizedMatch(source: string, destination: string): boolean {
	return source.toLowerCase().normalize('NFC') === destination.toLowerCase().normalize('NFC');
}
