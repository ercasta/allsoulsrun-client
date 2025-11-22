// API Types
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface Player {
  player_id: string;
  username: string;
  email: string;
  created_at: string;
  active_games_count: number;
}

export interface Game {
  game_id: string;
  game_name: string;
  player_id: string;
  created_at: string;
  step_length: number;
  max_steps_per_request: number;
  state: GameState;
}

export interface GameState {
  current_increment: number;
  next_watermark: number;
  processing_watermark: number | null;
  locked: boolean;
  tracker: Tracker;
}

export interface Tracker {
  total_points: number;
}

export interface CreateGameRequest {
  game_name: string;
  step_length: number;
  max_steps_per_request: number;
}

export interface AdvanceGameRequest {
  steps: number;
  from_increment: number;
}

export interface AdvanceGameResponse {
  game_id: string;
  new_increment: number;
  events: Event[];
  tracker: Tracker;
}

export interface Event {
  increment: number;
  step: number;
  event_type: string;
  data: Record<string, unknown>;
}

export interface Increment {
  increment_number: number;
  steps: number;
  events: Event[];
  tracker_snapshot: Tracker;
  created_at: string;
  acknowledged: boolean;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
      throw new Error(error.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async register(data: RegisterRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Player endpoints
  async getCurrentPlayer(): Promise<Player> {
    return this.request<Player>('/players/me');
  }

  // Game endpoints
  async createGame(data: CreateGameRequest): Promise<Game> {
    return this.request<Game>('/games', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async listGames(): Promise<Game[]> {
    return this.request<Game[]>('/games');
  }

  async getGame(gameId: string): Promise<Game> {
    return this.request<Game>(`/games/${gameId}`);
  }

  async advanceGame(gameId: string, data: AdvanceGameRequest): Promise<AdvanceGameResponse> {
    return this.request<AdvanceGameResponse>(`/games/${gameId}/advance`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getIncrements(gameId: string): Promise<Increment[]> {
    return this.request<Increment[]>(`/games/${gameId}/increments`);
  }

  async deleteGame(gameId: string): Promise<void> {
    await this.request<void>(`/games/${gameId}`, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
