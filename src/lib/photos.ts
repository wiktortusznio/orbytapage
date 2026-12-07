import fs from 'node:fs';
import path from 'node:path';

// Zdjęcia leżą w public/zdjecia/ jako NAZWA-800.webp i NAZWA-1600.webp.
// Sprawdzamy przy buildzie, które pliki istnieją – brak = zaślepka.
const dir = path.join(process.cwd(), 'public', 'zdjecia');

export function photoSizes(name: string): number[] {
  return [800, 1600].filter((w) => fs.existsSync(path.join(dir, `${name}-${w}.webp`)));
}

export function fileExists(file: string): boolean {
  return fs.existsSync(path.join(dir, file));
}
