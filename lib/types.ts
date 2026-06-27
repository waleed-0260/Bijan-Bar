export type MenuTag = "Spicy" | "Halal" | "Chef's Signature" | "Vegetarian" | "New";

export interface MenuItem {
  id: string;
  name: string;
  malay?: string;
  description: string;
  price: number;
  tags: MenuTag[];
  image?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  malay: string;
  items: MenuItem[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  seating: "Main Dining" | "Private Room" | "Bar";
  requests: string;
}

export interface OrderFormData {
  name: string;
  phone: string;
  type: "delivery" | "pickup";
  address: string;
  notes: string;
}
