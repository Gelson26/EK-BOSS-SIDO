
export interface Destination {
  id: string;
  name: string;
  price: number;
  description: string;
}

export type RideStatus = 'idle' | 'selecting_pickup' | 'requesting' | 'confirmed' | 'payment_pending';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
