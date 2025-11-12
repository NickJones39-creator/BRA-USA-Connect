export interface Location {
  name: string;
  country: string;
  lat: number;
  lon: number;
  timezone: string;
}

export const DEFAULT_A: Location = {
  name: "Curitiba",
  country: "BR",
  lat: -25.4284,
  lon: -49.2733,
  timezone: "America/Sao_Paulo"
};

export const DEFAULT_B: Location = {
  name: "New York City",
  country: "US",
  lat: 40.7128,
  lon: -74.0060,
  timezone: "America/New_York"
};

