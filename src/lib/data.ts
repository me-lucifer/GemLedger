// In-memory data store

export type PriceSnapshot = {
  date: string;
  source: string;
  low: number;
  high: number;
  notes?: string;
};

export type GemItem = {
  id: string;
  internalCode: string;
  species: string;
  variety: string;
  color: string;
  carat: number;
  cut: string;
  clarity: string;
  treatments: string[];
  origin: string;
  dimensions: string;
  RI: string; // Refractive Index
  SG: string; // Specific Gravity
  fluorescence: string;
  opticClass: string;
  photos: string[];
  certificates: string[];
  tags: string[];
  currentLocationId: string;
  status: 'Available' | 'CheckedOut' | 'Reserved' | 'Damaged';
  priceSnapshots: PriceSnapshot[];
  name: string; // Added for compatibility
};

export type ToolItem = {
  id: string;
  name: string;
  type: string;
  serial: string;
  condition: 'New' | 'Good' | 'Fair' | 'Poor';
  calibrationDue?: string;
  manuals: string[];
  photos: string[];
  currentLocationId: string;
  status: 'Available' | 'InUse' | 'UnderMaintenance';
};

export type Location = {
  id: string;
  name: string;
  code: string;
  type: 'Building' | 'Room' | 'Cabinet' | 'Drawer' | 'Tray' | 'Slot';
  parentId: string | null;
};

export type Movement = {
  id: string;
  itemId: string;
  itemType: 'Gem' | 'Tool';
  action: 'CheckOut' | 'CheckIn' | 'Reserve' | 'Damage' | 'Loss';
  byUser: string;
  role: string;
  purpose: string;
  courseSessionId?: string;
  dueDate?: string;
  timestamp: string;
  notes?: string;
};

export type Kit = {
    id: string;
    name: string;
    purpose: string;
    courseSessionId?: string;
    itemIds: string[];
    status: 'Ready' | 'Assembled' | 'CheckedOut';
}

export type CourseSession = {
    id: string;
    courseName: string;
    sessionCode: string;
    date: string;
    trainerUser: string;
    notes?: string;
}

export type Request = {
    id: string;
    requesterUser: string;
    role: string;
    itemId: string;
    status: 'Pending' | 'Approved' | 'Rejected' | 'Ready' | 'PickedUp' | 'Returned';
    neededOn: string;
    notes?: string;
}

export const gemItems: GemItem[] = [
  {
    id: 'G001',
    internalCode: 'CS01-A',
    species: 'Corundum',
    variety: 'Sapphire',
    color: 'Blue',
    carat: 2.1,
    cut: 'Oval',
    clarity: 'VVS1',
    treatments: ['Heated'],
    origin: 'Sri Lanka',
    dimensions: '8x6x4 mm',
    RI: '1.76-1.77',
    SG: '4.00',
    fluorescence: 'None',
    opticClass: 'Uniaxial',
    photos: [],
    certificates: ['GIA-12345'],
    tags: ['classic', 'engagement'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [{ date: '2023-10-26', source: 'GemWorld', low: 4500, high: 5500 }],
    name: 'Sapphire',
  },
  {
    id: 'G002',
    internalCode: 'BE02-B',
    species: 'Beryl',
    variety: 'Emerald',
    color: 'Green',
    carat: 1.4,
    cut: 'Emerald',
    clarity: 'SI1',
    treatments: ['Oiled'],
    origin: 'Colombia',
    dimensions: '7x5x3.5 mm',
    RI: '1.57-1.58',
    SG: '2.72',
    fluorescence: 'Faint Red',
    opticClass: 'Uniaxial',
    photos: [],
    certificates: [],
    tags: ['vivid', 'spring'],
    currentLocationId: 'L008',
    status: 'CheckedOut',
    priceSnapshots: [],
    name: 'Emerald',
  },
  {
    id: 'G003',
    internalCode: 'QA03-C',
    species: 'Quartz',
    variety: 'Amethyst',
    color: 'Purple',
    carat: 3.2,
    cut: 'Cushion',
    clarity: 'Eye-clean',
    treatments: [],
    origin: 'Brazil',
    dimensions: '10x8x6 mm',
    RI: '1.54-1.55',
    SG: '2.65',
    fluorescence: 'None',
    opticClass: 'Uniaxial',
    photos: [],
    certificates: [],
    tags: ['large', 'affordable'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [],
    name: 'Amethyst',
  },
    {
    id: 'G004',
    internalCode: 'CR04-D',
    species: 'Corundum',
    variety: 'Ruby',
    color: 'Red',
    carat: 1.8,
    cut: 'Pear',
    clarity: 'VS2',
    treatments: ['Heated'],
    origin: 'Myanmar',
    dimensions: '9x5.5x4 mm',
    RI: '1.76-1.77',
    SG: '4.00',
    fluorescence: 'Strong Red',
    opticClass: 'Uniaxial',
    photos: [],
    certificates: ['GIA-67890'],
    tags: ['pigeon-blood', 'investment'],
    currentLocationId: 'L008',
    status: 'Reserved',
    priceSnapshots: [],
    name: 'Ruby',
  },
  {
    id: 'G005',
    internalCode: 'DA05-E',
    species: 'Diamond',
    variety: 'Diamond',
    color: 'Colorless (D)',
    carat: 1.01,
    cut: 'Round Brilliant',
    clarity: 'IF',
    treatments: [],
    origin: 'Botswana',
    dimensions: '6.5x6.5x3.9 mm',
    RI: '2.42',
    SG: '3.52',
    fluorescence: 'None',
    opticClass: 'Isotropic',
    photos: [],
    certificates: ['GIA-11223'],
    tags: ['flawless', 'bridal'],
    currentLocationId: 'L008',
    status: 'Damaged',
    priceSnapshots: [],
    name: 'Diamond',
  },
    {
    id: 'G006',
    internalCode: 'OA06-F',
    species: 'Opal',
    variety: 'Black Opal',
    color: 'Multicolor',
    carat: 4.5,
    cut: 'Cabochon',
    clarity: 'Opaque',
    treatments: [],
    origin: 'Australia',
    dimensions: '15x10x4 mm',
    RI: '1.45',
    SG: '2.15',
    fluorescence: 'Variable',
    opticClass: 'Amorphous',
    photos: [],
    certificates: [],
    tags: ['play-of-color', 'statement'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [],
    name: 'Black Opal',
  },
  {
    id: 'G007',
    internalCode: 'GT07-G',
    species: 'Garnet',
    variety: 'Tsavorite',
    color: 'Green',
    carat: 2.5,
    cut: 'Trillion',
    clarity: 'VVS2',
    treatments: [],
    origin: 'Kenya',
    dimensions: '8x8x5 mm',
    RI: '1.74',
    SG: '3.65',
    fluorescence: 'None',
    opticClass: 'Isotropic',
    photos: [],
    certificates: [],
    tags: ['rare', 'vibrant'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [],
    name: 'Tsavorite',
  },
  {
    id: 'G008',
    internalCode: 'SA08-H',
    species: 'Spinel',
    variety: 'Spinel',
    color: 'Red',
    carat: 3.1,
    cut: 'Octagon',
    clarity: 'VVS1',
    treatments: [],
    origin: 'Tanzania',
    dimensions: '9x7x5 mm',
    RI: '1.72',
    SG: '3.60',
    fluorescence: 'Strong Red',
    opticClass: 'Isotropic',
    photos: [],
    certificates: [],
    tags: ['ruby-like', 'underrated'],
    currentLocationId: 'L008',
    status: 'CheckedOut',
    priceSnapshots: [],
    name: 'Spinel',
  },
  {
    id: 'G009',
    internalCode: 'TA09-I',
    species: 'Tourmaline',
    variety: 'Paraiba',
    color: 'Neon Blue',
    carat: 1.2,
    cut: 'Oval',
    clarity: 'SI1',
    treatments: ['Heated'],
    origin: 'Brazil',
    dimensions: '7.5x5.5x3 mm',
    RI: '1.62-1.64',
    SG: '3.06',
    fluorescence: 'None',
    opticClass: 'Uniaxial',
    photos: [],
    certificates: [],
    tags: ['electric', 'collectible'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [],
    name: 'Paraiba Tourmaline',
  },
  {
    id: 'G010',
    internalCode: 'ZA10-J',
    species: 'Zircon',
    variety: 'Zircon',
    color: 'Blue',
    carat: 4.2,
    cut: 'Round',
    clarity: 'Eye-clean',
    treatments: ['Heated'],
    origin: 'Cambodia',
    dimensions: '9x9x5.5 mm',
    RI: '1.93-1.98',
    SG: '4.69',
    fluorescence: 'Mustard Yellow',
    opticClass: 'Uniaxial',
    photos: [],
    certificates: [],
    tags: ['brilliant', 'diamond-alternative'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [],
    name: 'Zircon',
  },
    {
    id: 'G011',
    internalCode: 'PD11-K',
    species: 'Peridot',
    variety: 'Peridot',
    color: 'Olive Green',
    carat: 3.8,
    cut: 'Cushion',
    clarity: 'VS1',
    treatments: [],
    origin: 'Pakistan',
    dimensions: '9x9x6 mm',
    RI: '1.65-1.69',
    SG: '3.34',
    fluorescence: 'None',
    opticClass: 'Biaxial',
    photos: [],
    certificates: [],
    tags: ['summer', 'lime'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [],
    name: 'Peridot',
  },
  {
    id: 'G012',
    internalCode: 'AQ12-L',
    species: 'Beryl',
    variety: 'Aquamarine',
    color: 'Light Blue',
    carat: 5.6,
    cut: 'Emerald',
    clarity: 'VVS1',
    treatments: [],
    origin: 'Brazil',
    dimensions: '14x10x7 mm',
    RI: '1.57-1.58',
    SG: '2.72',
    fluorescence: 'None',
    opticClass: 'Uniaxial',
    photos: [],
    certificates: [],
    tags: ['sea-water', 'calm'],
    currentLocationId: 'L008',
    status: 'Available',
    priceSnapshots: [],
    name: 'Aquamarine',
  }
];

export const toolItems: ToolItem[] = [
    { id: 'T001', name: 'Microscope', type: 'Binocular', serial: 'M-12345', condition: 'Good', calibrationDue: '2024-12-01', manuals: [], photos: [], currentLocationId: 'L005', status: 'Available' },
    { id: 'T002', name: 'Refractometer', type: 'Digital', serial: 'R-67890', condition: 'New', manuals: [], photos: [], currentLocationId: 'L005', status: 'Available' },
    { id: 'T003', name: 'Polariscope', type: 'Desktop', serial: 'P-54321', condition: 'Fair', manuals: [], photos: [], currentLocationId: 'L005', status: 'InUse' },
    { id: 'T004', name: 'Gem Tweezers', type: 'Titanium', serial: 'TW-98765', condition: 'Good', manuals: [], photos: [], currentLocationId: 'L006', status: 'Available' },
    { id: 'T005', name: 'Dichroscope', type: 'Calcite', serial: 'D-13579', condition: 'New', manuals: [], photos: [], currentLocationId: 'L006', status: 'Available' },
    { id: 'T006', name: 'Spectroscope', type: 'Handheld', serial: 'S-24680', condition: 'Poor', calibrationDue: '2023-01-15', manuals: [], photos: [], currentLocationId: 'L005', status: 'UnderMaintenance' },
];

export const locations: Location[] = [
    { id: 'L001', name: 'Geology Building', code: 'GEO', type: 'Building', parentId: null },
    { id: 'L002', name: 'Main Lab', code: 'GEO-101', type: 'Room', parentId: 'L001' },
    { id: 'L003', name: 'Advanced Gemology Lab', code: 'GEO-205', type: 'Room', parentId: 'L001' },
    { id: 'L004', name: 'Cabinet A', code: 'CAB-A', type: 'Cabinet', parentId: 'L002' },
    { id: 'L005', name: 'Cabinet B', code: 'CAB-B', type: 'Cabinet', parentId: 'L002' },
    { id: 'L006', name: 'Drawer 1', code: 'DRW-A1', type: 'Drawer', parentId: 'L004' },
    { id: 'L007', name: 'Drawer 2', code: 'DRW-A2', type: 'Drawer', parentId: 'L004' },
    { id: 'L008', name: 'Specimen Tray 1', code: 'TRY-A1-01', type: 'Tray', parentId: 'L006' }
];

export const movements: Movement[] = [
    { id: 'M001', itemId: 'G002', itemType: 'Gem', action: 'CheckOut', byUser: 'student_user', role: 'Student', purpose: 'Lab work for GEM101', courseSessionId: 'CS001', dueDate: '2023-11-15', timestamp: '2023-10-26T10:00:00Z', notes: 'Checked out for hardness testing.'},
    { id: 'M002', itemId: 'T003', itemType: 'Tool', action: 'CheckOut', byUser: 'student_user', role: 'Student', purpose: 'Lab work for GEM101', courseSessionId: 'CS001', dueDate: '2023-11-15', timestamp: '2023-10-26T10:01:00Z'},
    { id: 'M003', itemId: 'G005', itemType: 'Gem', action: 'Damage', byUser: 'tech_user', role: 'Lab Technician', purpose: 'Accidental drop', timestamp: '2023-09-05T14:30:00Z', notes: 'Chipped on the girdle.'}
]

export const requests: Request[] = [
    { id: 'R001', requesterUser: 'student_user_2', role: 'Student', itemId: 'G001', status: 'Pending', neededOn: '2023-11-01', notes: 'For final project analysis.'},
    { id: 'R002', requesterUser: 'student_user_3', role: 'Student', itemId: 'T001', status: 'Approved', neededOn: '2023-10-28', notes: 'Need to observe inclusions in sample X.'},
    { id: 'R003', requesterUser: 'student_user_4', role: 'Student', itemId: 'G007', status: 'Rejected', neededOn: '2023-10-29', notes: 'Item reserved for another class.'}
]

export const kits: Kit[] = [
    { id: 'K001', name: 'GEM101 Intro Kit', purpose: 'Beginner gemology class', itemIds: ['G003', 'G005', 'T004', 'T005'], status: 'Ready'},
    { id: 'K002', name: 'Advanced Analysis Kit', purpose: 'For GEM302 course', itemIds: ['G001', 'G002', 'T001', 'T002', 'T003'], status: 'Assembled'}
];
export const courseSessions: CourseSession[] = [
    { id: 'CS001', courseName: 'GEM101', sessionCode: 'FALL23-A', date: '2023-09-01', trainerUser: 'Professor Plum' },
    { id: 'CS002', courseName: 'GEM302', sessionCode: 'FALL23-A', date: '2023-09-01', trainerUser: 'Professor Plum' },
];
