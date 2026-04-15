import type {
  Address,
  AuthResponse,
  CreateAddressPayload,
  CreateGenrePayload,
  CreateMoviePayload,
  CreateOrderPayload,
  CreateProfilePayload,
  CreateRoomPayload,
  CreateSessionPayload,
  CreateSnackComboPayload,
  CreateTicketPayload,
  CreateUserPayload,
  Genre,
  Movie,
  Order,
  Profile,
  Room,
  Session,
  SnackCombo,
  Ticket,
  User,
} from '../types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const TOKEN_KEY = 'cineweb_token';
const USER_KEY = 'cineweb_user';

export type AppRole = 'ADMIN' | 'USER';

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
};

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getStoredUser() {
  const storedValue = localStorage.getItem(USER_KEY);

  if (!storedValue) {
    return null;
  }

  try {
    return JSON.parse(storedValue) as User;
  } catch {
    return null;
  }
}

export function setStoredUser(user: User) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function setAuthSession(accessToken: string, user: User) {
  setStoredToken(accessToken);
  setStoredUser(user);
}

export function getStoredRole(): AppRole | null {
  const user = getStoredUser();
  const profileName = user?.profile?.name?.toUpperCase();

  if (profileName === 'ADMIN' || profileName === 'USER') {
    return profileName;
  }

  return null;
}

export function isAdmin() {
  return getStoredRole() === 'ADMIN';
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = getStoredToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    let message = `Erro ${response.status}`;
    try {
      const data = (await response.json()) as { message?: string | string[] };
      if (Array.isArray(data.message)) {
        message = data.message.join(', ');
      } else if (data.message) {
        message = data.message;
      }
    } catch {
      // Keep generic fallback message.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function login(email: string, password: string) {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
}

export function register(name: string, email: string, password: string) {
  return request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: { name, email, password },
  });
}

export function registerAdmin(name: string, email: string, password: string) {
  return request<AuthResponse>('/auth/register-admin', {
    method: 'POST',
    body: { name, email, password },
  });
}

export function getMe() {
  return request<User>('/auth/me');
}

export function getGenres() {
  return request<Genre[]>('/genres');
}

export function createGenre(payload: CreateGenrePayload) {
  return request<Genre>('/genres', { method: 'POST', body: payload });
}

export function deleteGenre(id: number) {
  return request<Genre>(`/genres/${id}`, { method: 'DELETE' });
}

export function updateGenre(id: number, payload: Partial<CreateGenrePayload>) {
  return request<Genre>(`/genres/${id}`, { method: 'PATCH', body: payload });
}

export function getMovies() {
  return request<Movie[]>('/movies');
}

export function createMovie(payload: CreateMoviePayload) {
  return request<Movie>('/movies', { method: 'POST', body: payload });
}

export function deleteMovie(id: number) {
  return request<Movie>(`/movies/${id}`, { method: 'DELETE' });
}

export function updateMovie(id: number, payload: Partial<CreateMoviePayload>) {
  return request<Movie>(`/movies/${id}`, { method: 'PATCH', body: payload });
}

export function getRooms() {
  return request<Room[]>('/rooms');
}

export function createRoom(payload: CreateRoomPayload) {
  return request<Room>('/rooms', { method: 'POST', body: payload });
}

export function deleteRoom(id: number) {
  return request<Room>(`/rooms/${id}`, { method: 'DELETE' });
}

export function updateRoom(id: number, payload: Partial<CreateRoomPayload>) {
  return request<Room>(`/rooms/${id}`, { method: 'PATCH', body: payload });
}

export function getSessions() {
  return request<Session[]>('/sessions');
}

export function createSession(payload: CreateSessionPayload) {
  return request<Session>('/sessions', { method: 'POST', body: payload });
}

export function deleteSession(id: number) {
  return request<Session>(`/sessions/${id}`, { method: 'DELETE' });
}

export function updateSession(id: number, payload: Partial<CreateSessionPayload>) {
  return request<Session>(`/sessions/${id}`, { method: 'PATCH', body: payload });
}

export function getTickets() {
  return request<Ticket[]>('/tickets');
}

export function createTicket(payload: CreateTicketPayload) {
  return request<Ticket>('/tickets', { method: 'POST', body: payload });
}

export function deleteTicket(id: number) {
  return request<Ticket>(`/tickets/${id}`, { method: 'DELETE' });
}

export function payTicket(id: number) {
  return request<Ticket>(`/tickets/${id}/pay`, { method: 'PATCH' });
}

export function getSnackCombos() {
  return request<SnackCombo[]>('/snack-combos');
}

export function createSnackCombo(payload: CreateSnackComboPayload) {
  return request<SnackCombo>('/snack-combos', { method: 'POST', body: payload });
}

export function deleteSnackCombo(id: number) {
  return request<SnackCombo>(`/snack-combos/${id}`, { method: 'DELETE' });
}

export function updateSnackCombo(id: number, payload: Partial<CreateSnackComboPayload>) {
  return request<SnackCombo>(`/snack-combos/${id}`, { method: 'PATCH', body: payload });
}

export function getOrders() {
  return request<Order[]>('/orders');
}

export function createOrder(payload: CreateOrderPayload) {
  return request<Order>('/orders', { method: 'POST', body: payload });
}

export function deleteOrder(id: number) {
  return request<Order>(`/orders/${id}`, { method: 'DELETE' });
}

export function getProfiles() {
  return request<Profile[]>('/profiles');
}

export function createProfile(payload: CreateProfilePayload) {
  return request<Profile>('/profiles', { method: 'POST', body: payload });
}

export function deleteProfile(id: string) {
  return request<Profile>(`/profiles/${id}`, { method: 'DELETE' });
}

export function updateProfile(id: string, payload: Partial<CreateProfilePayload>) {
  return request<Profile>(`/profiles/${id}`, { method: 'PATCH', body: payload });
}

export function getUsers() {
  return request<User[]>('/users');
}

export function createUser(payload: CreateUserPayload) {
  return request<User>('/users', { method: 'POST', body: payload });
}

export function deleteUser(id: string) {
  return request<User>(`/users/${id}`, { method: 'DELETE' });
}

export function updateUser(id: string, payload: Partial<CreateUserPayload>) {
  return request<User>(`/users/${id}`, { method: 'PATCH', body: payload });
}

export function getAddresses() {
  return request<Address[]>('/addresses');
}

export function createAddress(payload: CreateAddressPayload) {
  return request<Address>('/addresses', { method: 'POST', body: payload });
}

export function deleteAddress(id: string) {
  return request<Address>(`/addresses/${id}`, { method: 'DELETE' });
}

export function updateAddress(id: string, payload: Partial<CreateAddressPayload>) {
  return request<Address>(`/addresses/${id}`, { method: 'PATCH', body: payload });
}
