import { Exhibitor, Zone } from './types';

// Mock data with updated, high-precision coordinates for a 1200x800 map view
export const EXHIBITORS: Exhibitor[] = [
  // Hall 12.1 (Top Right)
  { id: '1', name: '3D Systems GmbH', hall: 'Hall 12.1', booth: 'D109', country: 'Germany', categories: ['AM Systems', 'Materials'], coords: { x: 950, y: 250 } },
  { id: '3', name: 'Stratasys GmbH', hall: 'Hall 12.1', booth: 'D121', country: 'Germany', categories: ['AM Systems', 'Software'], coords: { x: 980, y: 280 } },
  { id: '6', name: 'Voxeljet AG', hall: 'Hall 12.1', booth: 'C129', country: 'Germany', categories: ['AM Systems'], coords: { x: 890, y: 310 } },
  { id: '11', name: 'BASF 3D Printing Solutions', hall: 'Hall 12.1', booth: 'B61', country: 'Germany', categories: ['Materials'], coords: { x: 800, y: 150 } },
  { id: '15', name: 'Evonik', hall: 'Hall 12.1', booth: 'C69', country: 'Germany', categories: ['Materials'], coords: { x: 850, y: 200 } },

  // Hall 11.1 (Top Left)
  { id: '2', name: 'EOS GmbH', hall: 'Hall 11.1', booth: 'D31', country: 'Germany', categories: ['AM Systems'], coords: { x: 350, y: 200 } },
  { id: '8', name: 'Desktop Metal', hall: 'Hall 11.1', booth: 'C11', country: 'United States', categories: ['AM Systems'], coords: { x: 280, y: 150 } },
  { id: '9', name: 'Formlabs GmbH', hall: 'Hall 11.1', booth: 'E11', country: 'Germany', categories: ['AM Systems', 'Materials'], coords: { x: 420, y: 180 } },

  // Hall 12.0 (Bottom Right)
  { id: '4', name: 'HP 3D Printing', hall: 'Hall 12.0', booth: 'D59', country: 'Spain', categories: ['AM Systems'], coords: { x: 920, y: 550 } },
  { id: '10', name: 'Materialise GmbH', hall: 'Hall 12.0', booth: 'C139', country: 'Germany', categories: ['Software', 'Services'], coords: { x: 850, y: 650 } },
  { id: '13', name: 'Hexagon', hall: 'Hall 12.0', booth: 'B89', country: 'United Kingdom', categories: ['Software', 'Metrology'], coords: { x: 780, y: 580 } },
  
  // Hall 11.0 (Bottom Left)
  { id: '5', name: 'SLM Solutions Group AG', hall: 'Hall 11.0', booth: 'B59', country: 'Germany', categories: ['AM Systems'], coords: { x: 200, y: 550 } },
  { id: '7', name: 'Graphy Inc.', hall: 'Hall 11.0', booth: 'C51', country: 'South Korea', categories: ['Materials'], coords: { x: 280, y: 600 } },
  { id: '12', name: 'Trumpf SE + Co. KG', hall: 'Hall 11.0', booth: 'D51', country: 'Germany', categories: ['AM Systems'], coords: { x: 350, y: 650 } },
  { id: '14', name: 'Nikon SLM Solutions', hall: 'Hall 11.0', booth: 'C71', country: 'Germany', categories: ['AM Systems'], coords: { x: 300, y: 520 } },
];

// Predefined zones with updated, high-precision coordinates for the 1200x800 map
export const ZONES: Zone[] = [
    { id: 'z1', name: 'Entrance / Main Gate', hall: 'Outside', coords: { x: 50, y: 400 } },
    { id: 'z2', name: 'Hall 11.0 - Section A', hall: 'Hall 11.0', coords: { x: 150, y: 650 } },
    { id: 'z3', name: 'Hall 11.1 - Section C', hall: 'Hall 11.1', coords: { x: 180, y: 150 } },
    { id: 'z4', name: 'Hall 12.0 - Section B', hall: 'Hall 12.0', coords: { x: 950, y: 680 } },
    { id: 'z5', name: 'Hall 12.1 - Section D', hall: 'Hall 12.1', coords: { x: 1050, y: 180 } },
    { id: 'z6', name: 'Food Court Area', hall: 'Between Halls', coords: { x: 600, y: 400 } },
];