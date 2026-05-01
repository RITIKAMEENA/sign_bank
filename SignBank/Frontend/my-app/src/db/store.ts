import { roles, users, gestures, pages, commands, commandMappings, interactionLogs } from './mockData';
import type { Role, User, Gesture, Page, Command, CommandMapping, InteractionLog } from './types';

// Mutable in-memory store
let _roles: Role[] = [...roles];
let _users: User[] = [...users];
let _gestures: Gesture[] = [...gestures];
let _pages: Page[] = [...pages];
let _commands: Command[] = [...commands];
let _mappings: CommandMapping[] = [...commandMappings];
let _logs: InteractionLog[] = [...interactionLogs];

const genId = (prefix: string, list: { [key: string]: string }[]) => {
  const key = Object.keys(list[0])[0];
  const nums = list.map(i => parseInt(i[key].replace(/\D/g, ''), 10)).filter(n => !isNaN(n));
  const next = nums.length ? Math.max(...nums) + 1 : 1;
  return `${prefix}${String(next).padStart(3, '0')}`;
};

// ROLES
export const getRoles = () => _roles;

// USERS
export const getUsers = () => _users;
export const addUser = (u: Omit<User, 'user_id' | 'created_at'>) => {
  const newUser: User = { ...u, user_id: genId('U', _users as any), created_at: new Date().toISOString() };
  _users = [..._users, newUser];
  return newUser;
};
export const updateUser = (id: string, u: Partial<User>) => {
  _users = _users.map(x => x.user_id === id ? { ...x, ...u } : x);
};
export const deleteUser = (id: string) => { _users = _users.filter(x => x.user_id !== id); };

// GESTURES
export const getGestures = () => _gestures;
export const addGesture = (g: Omit<Gesture, 'gesture_id'>) => {
  const newG: Gesture = { ...g, gesture_id: genId('G', _gestures as any) };
  _gestures = [..._gestures, newG];
  return newG;
};
export const updateGesture = (id: string, g: Partial<Gesture>) => {
  _gestures = _gestures.map(x => x.gesture_id === id ? { ...x, ...g } : x);
};
export const deleteGesture = (id: string) => { _gestures = _gestures.filter(x => x.gesture_id !== id); };

// PAGES
export const getPages = () => _pages;
export const addPage = (p: Omit<Page, 'page_id'>) => {
  const newP: Page = { ...p, page_id: genId('P', _pages as any) };
  _pages = [..._pages, newP];
  return newP;
};
export const updatePage = (id: string, p: Partial<Page>) => {
  _pages = _pages.map(x => x.page_id === id ? { ...x, ...p } : x);
};
export const deletePage = (id: string) => { _pages = _pages.filter(x => x.page_id !== id); };

// COMMANDS
export const getCommands = () => _commands;
export const addCommand = (c: Omit<Command, 'command_id'>) => {
  const newC: Command = { ...c, command_id: genId('C', _commands as any) };
  _commands = [..._commands, newC];
  return newC;
};
export const updateCommand = (id: string, c: Partial<Command>) => {
  _commands = _commands.map(x => x.command_id === id ? { ...x, ...c } : x);
};
export const deleteCommand = (id: string) => { _commands = _commands.filter(x => x.command_id !== id); };

// MAPPINGS
export const getMappings = () => _mappings;
export const addMapping = (m: Omit<CommandMapping, 'map_id'>) => {
  const newM: CommandMapping = { ...m, map_id: genId('M', _mappings as any) };
  _mappings = [..._mappings, newM];
  return newM;
};
export const updateMapping = (id: string, m: Partial<CommandMapping>) => {
  _mappings = _mappings.map(x => x.map_id === id ? { ...x, ...m } : x);
};
export const deleteMapping = (id: string) => { _mappings = _mappings.filter(x => x.map_id !== id); };

// LOGS
export const getLogs = () => _logs;
export const addLog = (l: Omit<InteractionLog, 'interaction_id'>) => {
  const newL: InteractionLog = { ...l, interaction_id: genId('L', _logs as any) };
  _logs = [..._logs, newL];
  return newL;
};
