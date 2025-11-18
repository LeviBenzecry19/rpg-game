import { useState } from 'react';
import { SessionProvider, useSession } from './context/SessionContext';
import { GMView } from './components/GMView';
import { PlayerView } from './components/PlayerView';

function SessionSetup({ onCreateSession }: { onCreateSession: (name: string) => void }) {
  const [sessionName, setSessionName] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-red-900/20 to-gray-900">
      <div className="bg-gray-800 rounded-lg p-8 max-w-md w-full border-2 border-red-900 shadow-2xl">
        <h1 className="text-4xl font-bold text-red-500 mb-2 text-center">Ordem Paranormal</h1>
        <p className="text-gray-400 text-center mb-6">Session Manager</p>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Nome da Sessão</label>
            <input
              type="text"
              value={sessionName}
              onChange={(e) => setSessionName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sessionName.trim() && onCreateSession(sessionName)}
              placeholder="Ex: A Ordem da Calamidade"
              className="w-full bg-gray-900 text-white px-4 py-3 rounded border border-gray-700 focus:border-red-500 outline-none"
            />
          </div>

          <button
            onClick={() => sessionName.trim() && onCreateSession(sessionName)}
            disabled={!sessionName.trim()}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-6 py-3 rounded font-semibold transition-colors"
          >
            Criar Sessão
          </button>
        </div>

        <div className="mt-6 p-4 bg-gray-900 rounded border border-gray-700">
          <h3 className="text-sm font-semibold text-gray-300 mb-2">Sobre o Sistema:</h3>
          <ul className="text-xs text-gray-400 space-y-1">
            <li>• Visão do Mestre: Gerencie jogadores e aplique efeitos</li>
            <li>• Visão do Jogador: Visualize sua ficha de personagem</li>
            <li>• Controle de HP, Sanidade e PE em tempo real</li>
            <li>• Sistema baseado em Ordem Paranormal RPG</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function MainApp() {
  const { session, currentView, switchView, createSession, selectedPlayerId, selectPlayer } = useSession();

  if (!session) {
    return <SessionSetup onCreateSession={(name) => createSession(name, 'gm-1')} />;
  }

  const selectedPlayer = session.players.find(p => p.id === selectedPlayerId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900/10 to-gray-900">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur border-b border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-red-500">Ordem Paranormal RPG</h1>
              <p className="text-gray-400 text-sm">{session.name}</p>
            </div>

            <div className="flex items-center gap-4">
              {/* View Switcher */}
              <div className="flex bg-gray-800 rounded-lg p-1 border border-gray-700">
                <button
                  onClick={() => {
                    switchView('gm');
                    selectPlayer(null);
                  }}
                  className={`px-4 py-2 rounded font-semibold transition-colors ${
                    currentView === 'gm'
                      ? 'bg-red-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Mestre
                </button>
                <button
                  onClick={() => switchView('player')}
                  className={`px-4 py-2 rounded font-semibold transition-colors ${
                    currentView === 'player'
                      ? 'bg-red-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Jogador
                </button>
              </div>

              {/* Player Selector (when in player view) */}
              {currentView === 'player' && session.players.length > 0 && (
                <select
                  value={selectedPlayerId || ''}
                  onChange={(e) => selectPlayer(e.target.value || null)}
                  className="bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:border-red-500 outline-none"
                >
                  <option value="">Selecione um personagem</option>
                  {session.players.map((player) => (
                    <option key={player.id} value={player.id}>
                      {player.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-6">
        {currentView === 'gm' ? (
          <GMView />
        ) : selectedPlayer ? (
          <PlayerView character={selectedPlayer} />
        ) : (
          <div className="flex items-center justify-center h-[calc(100vh-200px)]">
            <div className="text-center">
              <p className="text-gray-400 text-xl mb-4">
                {session.players.length === 0
                  ? 'Nenhum personagem criado ainda'
                  : 'Selecione um personagem acima'}
              </p>
              {session.players.length === 0 && (
                <button
                  onClick={() => switchView('gm')}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded font-semibold"
                >
                  Ir para Visão do Mestre
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-gray-500 text-sm">
          <p>Session Manager para Ordem Paranormal RPG</p>
          <p className="text-xs mt-1">
            {session.players.length} {session.players.length === 1 ? 'jogador' : 'jogadores'} na sessão
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <SessionProvider>
      <MainApp />
    </SessionProvider>
  );
}
