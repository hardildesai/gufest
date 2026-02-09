export interface AdminPayload {
  id: string;
  username: string;
  email: string;
  role: string;
}

export interface TokenPayload {
  adminId: string;
  username: string;
  iat?: number;
  exp?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string>;
}

export interface WebSocketMessage {
  type: string;
  payload: any;
  timestamp: number;
}

export interface AuthRequest {
  username: string;
  password: string;
}