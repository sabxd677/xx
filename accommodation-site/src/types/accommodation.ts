export interface Accommodation {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  location: string;
  province: string;
  monthlyRent: number;
  deposit: number;
  adminFee: number;
  images: string[];
  amenities: string[];
  maxOccupants: number;
  bedrooms: number;
  bathrooms: number;
  type: "room" | "cottage" | "flat" | "house" | "bachelor" | "sharing";
  available: boolean;
  featured: boolean;
}

export interface BookingDetails {
  accommodationId: string;
  fullName: string;
  idNumber: string;
  phone: string;
  email: string;
  moveInDate: string;
  months: number;
  paymentMethod: "cashsend" | "ewallet" | "bank_transfer" | "capitec_pay";
}

export interface BookingConfirmation {
  bookingId: string;
  accommodation: Accommodation;
  details: BookingDetails;
  depositAmount: number;
  adminFee: number;
  totalDueNow: number;
  monthlyRent: number;
  firstMonthDue: number;
  status: "pending_payment" | "confirmed";
}
