export interface Role {
  role_id: string;
  role_name: 'admin' | 'operator' | 'viewer';
}

export interface User {
  user_id: string;
  username: string;
  password_hash: string;
  email: string;
  gesture_hash: string;
  role_id: string;
  created_at: string;
}

export interface Gesture {
  gesture_id: string;
  gesture_name: string;
  gesture_symbol: string;
}

export interface Page {
  page_id: string;
  page_name: string;
  role_id: string;
}

export interface Command {
  command_id: string;
  command_name: string;
  command_description: string;
  page_id: string;
}

export interface CommandMapping {
  map_id: string;
  command_id: string;
  role_id: string;
  gesture_id: string;
  user_id: string | null;
  is_active: boolean;
}

export interface InteractionLog {
  interaction_id: string;
  command_id: string;
  user_id: string;
  gesture_id: string;
  executed_at: string;
  status: string;
  metadata: string;
}
