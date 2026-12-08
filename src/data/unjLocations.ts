import { ItemCategory, UnjLocation, UnjZoneName } from '../types/temuKampus';

export const UNJ_ZONES: UnjZoneName[] = [
  'Zona Fakultas',
  'Zona Gedung & Perpustakaan',
  'Zona Kantin',
  'Zona Area Parkir',
];

export const UNJ_LOCATIONS: UnjLocation[] = [
  // Zona Fakultas (6)
  {
    id: 'loc-fip',
    name: 'Fakultas Ilmu Pendidikan (FIP)',
    shortName: 'FIP',
    zone: 'Zona Fakultas',
  },
  {
    id: 'loc-fbs',
    name: 'Fakultas Bahasa dan Seni (FBS)',
    shortName: 'FBS',
    zone: 'Zona Fakultas',
  },
  {
    id: 'loc-fmipa',
    name: 'Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)',
    shortName: 'FMIPA',
    zone: 'Zona Fakultas',
  },
  {
    id: 'loc-fish',
    name: 'Fakultas Ilmu Sosial dan Hukum (FISH)',
    shortName: 'FISH',
    zone: 'Zona Fakultas',
  },
  {
    id: 'loc-ft',
    name: 'Fakultas Teknik (FT)',
    shortName: 'FT',
    zone: 'Zona Fakultas',
  },
  {
    id: 'loc-feb',
    name: 'Fakultas Ekonomi dan Bisnis (FEB)',
    shortName: 'FEB',
    zone: 'Zona Fakultas',
  },
  // Zona Gedung & Perpustakaan (5)
  {
    id: 'loc-perpus',
    name: 'UPT Perpustakaan UNJ',
    shortName: 'UPT Perpustakaan',
    zone: 'Zona Gedung & Perpustakaan',
  },
  {
    id: 'loc-sfd-a',
    name: 'Gedung SFD Tower A',
    shortName: 'SFD Tower A',
    zone: 'Zona Gedung & Perpustakaan',
  },
  {
    id: 'loc-sfd-b',
    name: 'Gedung SFD Tower B',
    shortName: 'SFD Tower B',
    zone: 'Zona Gedung & Perpustakaan',
  },
  {
    id: 'loc-dewi-sartika',
    name: 'Gedung Raden Dewi Sartika',
    shortName: 'Gd. Dewi Sartika',
    zone: 'Zona Gedung & Perpustakaan',
  },
  {
    id: 'loc-kartini',
    name: 'Gedung Raden Ajeng Kartini',
    shortName: 'Gd. R.A. Kartini',
    zone: 'Zona Gedung & Perpustakaan',
  },
  // Zona Kantin (3)
  {
    id: 'loc-blok-m',
    name: 'Kantin Blok M',
    shortName: 'Kantin Blok M',
    zone: 'Zona Kantin',
  },
  {
    id: 'loc-biru',
    name: 'Kantin Biru',
    shortName: 'Kantin Biru',
    zone: 'Zona Kantin',
  },
  {
    id: 'loc-daksinapati',
    name: 'Kantin Daksinapati',
    shortName: 'Kantin Daksinapati',
    zone: 'Zona Kantin',
  },
  // Zona Area Parkir (2)
  {
    id: 'loc-parkir-spiral',
    name: 'Parkir Spiral',
    shortName: 'Parkir Spiral',
    zone: 'Zona Area Parkir',
  },
  {
    id: 'loc-parkir-pemuda',
    name: 'Parkir Pemuda',
    shortName: 'Parkir Pemuda',
    zone: 'Zona Area Parkir',
  },
];

export const ITEM_CATEGORIES: ItemCategory[] = [
  'Elektronik',
  'Dokumen & KTM',
  'Kunci & Dompet',
  'Aksesoris',
  'Perlengkapan Kuliah',
  'Lainnya',
];

export function getZoneByLocationName(locationName: string): UnjZoneName {
  const match = UNJ_LOCATIONS.find((loc) => loc.name === locationName);
  return match ? match.zone : 'Zona Fakultas';
}
