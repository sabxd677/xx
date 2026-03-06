export interface Accommodation {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  location: string;
  price: number;
  depositPercent: number;
  images: string[];
  amenities: string[];
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  rating: number;
  reviewCount: number;
  type: "apartment" | "house" | "villa" | "studio" | "cabin";
  featured: boolean;
}

export interface BookingDetails {
  accommodationId: string;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  depositAmount: number;
  totalAmount: number;
}

export interface BookingConfirmation {
  bookingId: string;
  accommodation: Accommodation;
  details: BookingDetails;
  depositPaid: number;
  remainingBalance: number;
  status: "confirmed";
}
