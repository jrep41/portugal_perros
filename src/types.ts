/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Beach {
  id: string;
  name: string;
  city: string;
  drivingTime: number; // in minutes from Perre
  type: 'dog_friendly' | 'restricted';
  description: string;
  recommendedHours?: string;
  coordinates: { x: number; y: number }; // relative SVG percentage coordinates for the interactive map
  dogSafetyRating: number; // 1-5 scale
  highlights: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  focus: string;
  description: string;
  activities: string[];
  recommendedBeachId?: string;
  tag: 'coastal' | 'interior' | 'nature' | 'cultural';
}

export interface WeatherData {
  tempMax: number;
  tempMin: number;
  humidity: string;
  windSpeed: string;
  tips: string[];
}

export interface PackingItem {
  id: string;
  name: string;
  category: 'safety' | 'beach' | 'essentials';
  description: string;
}
