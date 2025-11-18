import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Character, Session, StatusEffect, Stats } from '../types/character';
import { createNewCharacter } from '../utils/characterUtils';

interface SessionContextType {
  session: Session | null;
  currentView: 'gm' | 'player';
  selectedPlayerId: string | null;
  createSession: (name: string, gmId: string) => void;
  addPlayer: (name: string) => void;
  removePlayer: (playerId: string) => void;
  updatePlayerStats: (playerId: string, stats: Partial<Stats>) => void;
  addStatusEffect: (playerId: string, effect: StatusEffect) => void;
  removeStatusEffect: (playerId: string, effectId: string) => void;
  updateCharacter: (playerId: string, updates: Partial<Character>) => void;
  switchView: (view: 'gm' | 'player') => void;
  selectPlayer: (playerId: string | null) => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [currentView, setCurrentView] = useState<'gm' | 'player'>('gm');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  const createSession = useCallback((name: string, gmId: string) => {
    const newSession: Session = {
      id: `session-${Date.now()}`,
      name,
      gmId,
      players: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setSession(newSession);
  }, []);

  const addPlayer = useCallback((name: string) => {
    if (!session) return;

    const newPlayer = createNewCharacter(`player-${Date.now()}`, name);
    setSession({
      ...session,
      players: [...session.players, newPlayer],
      updatedAt: Date.now(),
    });
  }, [session]);

  const removePlayer = useCallback((playerId: string) => {
    if (!session) return;

    setSession({
      ...session,
      players: session.players.filter(p => p.id !== playerId),
      updatedAt: Date.now(),
    });

    if (selectedPlayerId === playerId) {
      setSelectedPlayerId(null);
    }
  }, [session, selectedPlayerId]);

  const updatePlayerStats = useCallback((playerId: string, stats: Partial<Stats>) => {
    if (!session) return;

    setSession({
      ...session,
      players: session.players.map(player =>
        player.id === playerId
          ? { ...player, stats: { ...player.stats, ...stats } }
          : player
      ),
      updatedAt: Date.now(),
    });
  }, [session]);

  const addStatusEffect = useCallback((playerId: string, effect: StatusEffect) => {
    if (!session) return;

    setSession({
      ...session,
      players: session.players.map(player =>
        player.id === playerId
          ? { ...player, statusEffects: [...player.statusEffects, effect] }
          : player
      ),
      updatedAt: Date.now(),
    });
  }, [session]);

  const removeStatusEffect = useCallback((playerId: string, effectId: string) => {
    if (!session) return;

    setSession({
      ...session,
      players: session.players.map(player =>
        player.id === playerId
          ? {
              ...player,
              statusEffects: player.statusEffects.filter(e => e.id !== effectId)
            }
          : player
      ),
      updatedAt: Date.now(),
    });
  }, [session]);

  const updateCharacter = useCallback((playerId: string, updates: Partial<Character>) => {
    if (!session) return;

    setSession({
      ...session,
      players: session.players.map(player =>
        player.id === playerId
          ? { ...player, ...updates }
          : player
      ),
      updatedAt: Date.now(),
    });
  }, [session]);

  const switchView = useCallback((view: 'gm' | 'player') => {
    setCurrentView(view);
  }, []);

  const selectPlayer = useCallback((playerId: string | null) => {
    setSelectedPlayerId(playerId);
  }, []);

  return (
    <SessionContext.Provider
      value={{
        session,
        currentView,
        selectedPlayerId,
        createSession,
        addPlayer,
        removePlayer,
        updatePlayerStats,
        addStatusEffect,
        removeStatusEffect,
        updateCharacter,
        switchView,
        selectPlayer,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
}
