export interface ItineraryRequest {
  destination: string;
  days: number;
  budget: string; // '$' | '$$' | '$$$'
  vibe: string;   // 'Relaxed' | 'Cultural' | 'Adventure' | 'Foodie' | etc.
  dateRange?: string;
}

export interface Activity {
  id?: string;
  time: string;
  duration: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  cost?: string;
  imageUrl?: string;
  imageQuery?: string;
}

export interface DayPlan {
  dayNumber: number;
  title: string;
  activities: Activity[];
}

export interface Itinerary {
  destination: string;
  dateRange: string;
  budget: string;
  vibe: string;
  days: DayPlan[];
  summaryNote: string;
}

export interface SampleDestination {
  name: string;
  country: string;
  days: number;
  budget: string;
  vibe: string;
  bgUrl?: string;
}
