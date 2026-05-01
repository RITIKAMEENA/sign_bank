import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, Gesture, Page, Command, CommandMapping } from '../db/types';
import * as store from '../db/store';

interface DataContextType {
  users: User[];
  gestures: Gesture[];
  pages: Page[];
  commands: Command[];
  mappings: CommandMapping[];
  refreshUsers: () => void;
  refreshGestures: () => void;
  refreshPages: () => void;
  refreshCommands: () => void;
  refreshMappings: () => void;
}

const DataContext = createContext<DataContextType | null>(null);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>(store.getUsers());
  const [gestures, setGestures] = useState<Gesture[]>(store.getGestures());
  const [pages, setPages] = useState<Page[]>(store.getPages());
  const [commands, setCommands] = useState<Command[]>(store.getCommands());
  const [mappings, setMappings] = useState<CommandMapping[]>(store.getMappings());

  return (
    <DataContext.Provider value={{
      users, gestures, pages, commands, mappings,
      refreshUsers: () => setUsers([...store.getUsers()]),
      refreshGestures: () => setGestures([...store.getGestures()]),
      refreshPages: () => setPages([...store.getPages()]),
      refreshCommands: () => setCommands([...store.getCommands()]),
      refreshMappings: () => setMappings([...store.getMappings()]),
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
