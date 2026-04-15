export type TicketType = 'FULL' | 'HALF';
export type OrderItemType = 'TICKET' | 'COMBO';

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  genreId: number;
  duration: number;
  ageRating: string;
  genre?: Genre;
}

export interface Room {
  id: number;
  identifier: string;
  capacity: number;
}

export interface Session {
  id: number;
  movieId: number;
  roomId: number;
  dateTime: string;
  ticketPrice: number;
  movie?: Movie;
  room?: Room;
  _count?: {
    tickets: number;
  };
}

export interface Ticket {
  id: number;
  sessionId: number;
  buyerId: string;
  type: TicketType;
  paidValue: number;
  isPaid: boolean;
  paidAt?: string | null;
  session?: Session;
  buyer?: UserPublic;
}

export interface SnackCombo {
  id: number;
  name: string;
  description: string;
  price: number;
}

export interface OrderItem {
  id: number;
  orderId: number;
  type: OrderItemType;
  referenceId: number;
  value: number;
}

export interface Order {
  id: number;
  dateTime: string;
  totalValue: number;
  items: OrderItem[];
}

export interface UserPublic {
  id: string;
  email: string;
  name: string;
  profileId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  users?: UserPublic[];
}

export interface Address {
  id: string;
  street: string;
  number: number;
  city: string;
  state: string;
  zipCode: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  user?: UserPublic;
}

export interface User {
  id: string;
  email: string;
  name: string;
  profileId: string;
  profile?: Profile;
  address?: Pick<Address, 'id' | 'city' | 'state'> | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface CreateGenrePayload {
  name: string;
}

export interface CreateMoviePayload {
  title: string;
  genreId: number;
  duration: number;
  ageRating: string;
}

export interface CreateRoomPayload {
  identifier: string;
  capacity: number;
}

export interface CreateSessionPayload {
  movieId: number;
  roomId: number;
  dateTime: string;
  ticketPrice: number;
}

export interface CreateTicketPayload {
  sessionId: number;
  type: TicketType;
  paidValue?: number;
}

export interface CreateSnackComboPayload {
  name: string;
  description: string;
  price: number;
}

export interface CreateOrderPayload {
  items: Array<{
    type: OrderItemType;
    referenceId: number;
  }>;
}

export interface CreateProfilePayload {
  name: string;
}

export interface CreateUserPayload {
  email: string;
  password: string;
  name: string;
  profileId: string;
}

export interface CreateAddressPayload {
  street: string;
  number: number;
  city: string;
  state: string;
  zipCode: string;
  userId: string;
}
