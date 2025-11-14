
export interface Exhibitor {
  id: string;
  name: string;
  hall: string;
  booth: string;
  country: string;
  categories: string[];
  coords: { x: number; y: number }; // For map placement
}

export interface NewsArticle {
  title: string;
  url: string;
  snippet: string;
}

// A Zone represents a clickable area or a predefined location
export interface Zone {
  id: string;
  name: string;
  hall: string;
  // For map placement of location icon
  coords: { x: number; y: number };
}
