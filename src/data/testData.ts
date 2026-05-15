import { CarSearchParams } from '../interfaces/carRental.interface';

function futureDate(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

export const LOCATIONS = [
  'New York',
  'Los Angeles',
  'Chicago',
  'Miami',
];

export const DRIVER_AGE = {
  valid: 30,
  underage: 17,
  boundary: 18,
  negative: -5,
  maximum: 65,
};

export const CAR_SEARCH_DATA: Record<string, CarSearchParams> = {
  newYorkStandard: {
    pickUpLocation: 'New York',
    pickUpDate: futureDate(7),
    dropOffDate: futureDate(10),
    pickUpTime: '10:00',
    dropOffTime: '10:00',
  },

  miamiStandard: {
    pickUpLocation: 'Miami',
    pickUpDate: futureDate(14),
    dropOffDate: futureDate(17),
  },

  differentDropOff: {
    pickUpLocation: 'New York',
    dropOffLocation: 'JFK Airport, New York',
    differentDropOff: true,
    pickUpDate: futureDate(7),
    dropOffDate: futureDate(10),
  },

  youngDriver: {
    pickUpLocation: 'New York',
    pickUpDate: futureDate(14),
    dropOffDate: futureDate(17),
    driverAge: DRIVER_AGE.boundary,
  },
};

export const API_OBJECT_DATA = {
  laptop: {
    name: 'MacBook Pro 16',
    data: {
      year: 2024,
      price: 2399.99,
      CPU: 'M3 Max',
      RAM: '36 GB',
    },
  },

  phone: {
    name: 'iPhone 16 Pro',
    data: {
      year: 2024,
      price: 999.99,
      color: 'Desert Titanium',
      capacity: '256 GB',
    },
  },

  minimal: {
    name: 'Minimal Object',
  },
};