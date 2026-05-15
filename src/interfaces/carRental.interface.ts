export interface CarSearchParams {
  pickUpLocation: string;
  dropOffLocation?: string;
  pickUpDate: string;
  dropOffDate: string;
  pickUpTime?: string;
  dropOffTime?: string;
  driverAge?: number;
  differentDropOff?: boolean;
}

export interface CarFilterOptions {
  carType?: CarType[];
  transmission?: TransmissionType;
  minPrice?: number;
  maxPrice?: number;
}

export interface CarRentalResult {
  carName: string;
  price: string;
  supplier: string;
}

export type CarType = 'Economy' | 'Compact' | 'SUV' | 'Minivan' | 'Luxury';
export type TransmissionType = 'Automatic' | 'Manual';