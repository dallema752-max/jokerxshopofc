
export interface ChipPackage {
  id: string;
  name: string;
  amount: string;
  pricePromo: string;
  priceNormal: string;
  discount?: string;
}

export interface UserFormData {
  userId: string;
  whatsapp: string;
}

export interface Testimonial {
  id: number;
  name: string;
  message: string;
  time: string;
}
