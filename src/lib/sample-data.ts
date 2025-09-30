export type Gemstone = {
  id: string;
  name: string;
  color: string;
  hardness: number;
  origin: string;
  price: number;
  inStock: boolean;
};

export const sampleGemstones: Gemstone[] = [
  { id: 'GEM-001', name: 'Diamond', color: 'Colorless', hardness: 10, origin: 'South Africa', price: 5000, inStock: true },
  { id: 'GEM-002', name: 'Ruby', color: 'Red', hardness: 9, origin: 'Myanmar', price: 3000, inStock: true },
  { id: 'GEM-003', name: 'Sapphire', color: 'Blue', hardness: 9, origin: 'Sri Lanka', price: 2500, inStock: false },
  { id: 'GEM-004', name: 'Emerald', color: 'Green', hardness: 7.5, origin: 'Colombia', price: 2000, inStock: true },
  { id: 'GEM-005', name: 'Amethyst', color: 'Purple', hardness: 7, origin: 'Brazil', price: 100, inStock: true },
  { id: 'GEM-006', name: 'Topaz', color: 'Yellow', hardness: 8, origin: 'Russia', price: 300, inStock: false },
  { id: 'GEM-007', name: 'Opal', color: 'Multicolor', hardness: 6, origin: 'Australia', price: 800, inStock: true },
  { id: 'GEM-008', name: 'Garnet', color: 'Red', hardness: 7.5, origin: 'India', price: 150, inStock: true },
  { id: 'GEM-009', name: 'Aquamarine', color: 'Blue-Green', hardness: 7.5, origin: 'Pakistan', price: 400, inStock: true },
  { id: 'GEM-010', name: 'Peridot', color: 'Green', hardness: 6.5, origin: 'USA', price: 200, inStock: false },
  { id: 'GEM-011', name: 'Tourmaline', color: 'Pink', hardness: 7, origin: 'Nigeria', price: 350, inStock: true },
  { id: 'GEM-012', name: 'Zircon', color: 'Brown', hardness: 7.5, origin: 'Cambodia', price: 250, inStock: true },
];

export function gemstonesToCsv(data: Gemstone[]): string {
    const header = Object.keys(data[0]).join(',');
    const rows = data.map(row => Object.values(row).join(','));
    return [header, ...rows].join('\n');
}

export function csvToGemstones(csv: string): Gemstone[] {
  const lines = csv.trim().split('\n');
  const header = lines[0].split(',');
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const gemstone: any = {};
    header.forEach((key, i) => {
        const value = values[i];
        if (key === 'hardness' || key === 'price') {
            gemstone[key] = parseFloat(value);
        } else if (key === 'inStock') {
            gemstone[key] = value === 'true';
        } else {
            gemstone[key] = value;
        }
    });
    return gemstone as Gemstone;
  });
}
