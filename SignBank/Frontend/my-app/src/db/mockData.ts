import type { Role, User, Gesture, Page, Command, CommandMapping, InteractionLog } from './types';

export const roles: Role[] = [
  { role_id: 'R000', role_name: 'admin' },
  { role_id: 'R001', role_name: 'operator' },
  { role_id: 'R002', role_name: 'viewer' },
];

export const users: User[] = [
  { user_id: 'U000', username: 'admin', password_hash: 'admin123', email: 'admin@signbank.com', gesture_hash: '', role_id: 'R000', created_at: '2024-01-01T00:00:00Z' },
  { user_id: '1111', username: '1111', password_hash: 'G001-G002-G003', email: 'operator1@signbank.com', gesture_hash: 'G001', role_id: 'R001', created_at: '2024-01-02T00:00:00Z' },
  { user_id: '1212', username: '1212', password_hash: 'G002-G003-G004', email: 'operator2@signbank.com', gesture_hash: 'G002', role_id: 'R001', created_at: '2024-01-03T00:00:00Z' },
  { user_id: '2111', username: '2111', password_hash: 'G001-G002-G001', email: 'viewer1@signbank.com', gesture_hash: 'G001', role_id: 'R002', created_at: '2024-01-04T00:00:00Z' },
  { user_id: '2212', username: '2212', password_hash: 'G003-G004-G005', email: 'viewer2@signbank.com', gesture_hash: 'G003', role_id: 'R002', created_at: '2024-01-05T00:00:00Z' },
];

export const gestures: Gesture[] = [
  { gesture_id: 'G001', gesture_name: 'One Finger', gesture_symbol: '☝️' },
  { gesture_id: 'G002', gesture_name: 'Two Finger', gesture_symbol: '✌️' },
  { gesture_id: 'G003', gesture_name: 'Three Finger', gesture_symbol: '🤌' },
  { gesture_id: 'G004', gesture_name: 'Closed middle Two Finger', gesture_symbol: '🤘' },
  { gesture_id: 'G005', gesture_name: 'Open Palm', gesture_symbol: '🖐️' },
  { gesture_id: 'G006', gesture_name: 'Thumbs Up', gesture_symbol: '👍' },
  { gesture_id: 'G007', gesture_name: 'Thumbs Down', gesture_symbol: '👎' },
  { gesture_id: 'G008', gesture_name: 'Fist', gesture_symbol: '✊' },
  { gesture_id: 'G009', gesture_name: 'Middle Two Closed', gesture_symbol: '🤟' },
];

export const pages: Page[] = [
  { page_id: 'P001', page_name: 'Operator Dashboard', role_id: 'R001' },
  { page_id: 'P002', page_name: 'Operator Balance Page', role_id: 'R001' },
  { page_id: 'P003', page_name: 'Viewer Dashboard', role_id: 'R002' },
  { page_id: 'P004', page_name: 'Viewer Log Page', role_id: 'R002' },
  { page_id: 'P005', page_name: 'Viewer Analytics Page', role_id: 'R002' },
];

export const commands: Command[] = [
  { command_id: 'C001', command_name: 'Check Balance', command_description: 'Used to Check the Balance of the Operator', page_id: 'P001' },
  { command_id: 'C002', command_name: 'Logout', command_description: 'Used to logout', page_id: 'P001' },
  { command_id: 'C003', command_name: 'Back', command_description: 'Used to go back', page_id: 'P002' },
  { command_id: 'C004', command_name: 'View Logs', command_description: 'Used to navigate to the View log page', page_id: 'P003' },
  { command_id: 'C005', command_name: 'View Analytics', command_description: 'Used to navigate to the View Analytics page', page_id: 'P003' },
  { command_id: 'C006', command_name: 'Logout', command_description: 'Used to logout', page_id: 'P003' },
  { command_id: 'C007', command_name: 'Back', command_description: 'Used to go back', page_id: 'P004' },
  { command_id: 'C008', command_name: 'Back', command_description: 'Used to go back', page_id: 'P005' },
];

export const commandMappings: CommandMapping[] = [
  // Operator role defaults
  { map_id: 'M001', command_id: 'C001', role_id: 'R001', gesture_id: 'G002', user_id: null, is_active: true },
  { map_id: 'M002', command_id: 'C002', role_id: 'R001', gesture_id: 'G008', user_id: null, is_active: true },
  { map_id: 'M003', command_id: 'C003', role_id: 'R001', gesture_id: 'G008', user_id: null, is_active: true },
  // Viewer role defaults
  { map_id: 'M004', command_id: 'C004', role_id: 'R002', gesture_id: 'G001', user_id: null, is_active: true },
  { map_id: 'M005', command_id: 'C005', role_id: 'R002', gesture_id: 'G002', user_id: null, is_active: true },
  { map_id: 'M006', command_id: 'C006', role_id: 'R002', gesture_id: 'G008', user_id: null, is_active: true },
  { map_id: 'M007', command_id: 'C007', role_id: 'R002', gesture_id: 'G008', user_id: null, is_active: true },
  { map_id: 'M008', command_id: 'C008', role_id: 'R002', gesture_id: 'G008', user_id: null, is_active: true },
];

export const interactionLogs: InteractionLog[] = [
  { interaction_id: 'L001', command_id: 'C001', user_id: '1111', gesture_id: 'G002', executed_at: '2024-03-01T10:00:00Z', status: 'success', metadata: 'Balance checked' },
  { interaction_id: 'L002', command_id: 'C004', user_id: '2111', gesture_id: 'G001', executed_at: '2024-03-01T11:00:00Z', status: 'success', metadata: 'Navigated to logs' },
  { interaction_id: 'L003', command_id: 'C005', user_id: '2111', gesture_id: 'G002', executed_at: '2024-03-01T11:30:00Z', status: 'success', metadata: 'Navigated to analytics' },
  { interaction_id: 'L004', command_id: 'C002', user_id: '1111', gesture_id: 'G008', executed_at: '2024-03-01T12:00:00Z', status: 'success', metadata: 'Logged out' },
  { interaction_id: 'L005', command_id: 'C006', user_id: '2212', gesture_id: 'G008', executed_at: '2024-03-02T09:00:00Z', status: 'success', metadata: 'Logged out' },
  { interaction_id: 'L006', command_id: 'C001', user_id: '1212', gesture_id: 'G002', executed_at: '2024-03-02T10:00:00Z', status: 'failed', metadata: 'Gesture not recognized' },
];
