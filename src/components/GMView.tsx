import { useState } from 'react';
import { useSession } from '../context/SessionContext';
import type { Character, StatusEffect } from '../types/character';

export function GMView() {
  const {
    session,
    addPlayer,
    removePlayer,
    updatePlayerStats,
    addStatusEffect,
    removeStatusEffect,
  } = useSession();

  const [newPlayerName, setNewPlayerName] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<Character | null>(null);
  const [showEffectModal, setShowEffectModal] = useState(false);
  const [newEffect, setNewEffect] = useState({
    name: '',
    description: '',
    duration: 1,
    type: 'buff' as 'buff' | 'debuff' | 'condition',
  });

  const handleAddPlayer = () => {
    if (newPlayerName.trim()) {
      addPlayer(newPlayerName.trim());
      setNewPlayerName('');
    }
  };

  const handleStatChange = (playerId: string, stat: string, value: number) => {
    updatePlayerStats(playerId, { [stat]: value });
  };

  const handleApplyEffect = () => {
    if (selectedPlayer && newEffect.name.trim()) {
      const effect: StatusEffect = {
        id: `effect-${Date.now()}`,
        name: newEffect.name,
        description: newEffect.description,
        duration: newEffect.duration,
        type: newEffect.type,
        appliedBy: 'GM',
      };
      addStatusEffect(selectedPlayer.id, effect);
      setShowEffectModal(false);
      setNewEffect({ name: '', description: '', duration: 1, type: 'buff' });
    }
  };

  if (!session) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-400 text-xl">Sessão não iniciada</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-gray-800 rounded-lg p-6 mb-6 border-2 border-red-900">
        <h1 className="text-3xl font-bold text-red-500 mb-2">Visão do Mestre</h1>
        <p className="text-gray-300">Sessão: {session.name}</p>
      </div>

      {/* Add Player */}
      <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
        <h2 className="text-xl font-bold text-red-400 mb-4">Adicionar Jogador</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddPlayer()}
            placeholder="Nome do personagem"
            className="flex-1 bg-gray-900 text-white px-4 py-2 rounded border border-gray-700 focus:border-red-500 outline-none"
          />
          <button
            onClick={handleAddPlayer}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-semibold transition-colors"
          >
            Adicionar
          </button>
        </div>
      </div>

      {/* Players Grid */}
      {session.players.length === 0 ? (
        <div className="bg-gray-800 rounded-lg p-12 text-center border border-gray-700">
          <p className="text-gray-400 text-lg">Nenhum jogador na sessão</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {session.players.map((player) => (
            <div key={player.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              {/* Player Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{player.name}</h3>
                  <p className="text-gray-400">{player.class} - {player.origin}</p>
                </div>
                <button
                  onClick={() => removePlayer(player.id)}
                  className="text-red-500 hover:text-red-400 text-sm"
                >
                  Remover
                </button>
              </div>

              {/* Stats Controls */}
              <div className="space-y-3 mb-4">
                {/* HP */}
                <div className="bg-gray-900 p-3 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">HP</span>
                    <span className="text-white font-mono">
                      {player.stats.currentHP}/{player.stats.maxHP}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentHP',
                        Math.max(0, player.stats.currentHP - 1)
                      )}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                    >
                      -1
                    </button>
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentHP',
                        Math.max(0, player.stats.currentHP - 5)
                      )}
                      className="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded text-sm"
                    >
                      -5
                    </button>
                    <input
                      type="number"
                      value={player.stats.currentHP}
                      onChange={(e) => handleStatChange(
                        player.id,
                        'currentHP',
                        Math.max(0, Math.min(player.stats.maxHP, parseInt(e.target.value) || 0))
                      )}
                      className="flex-1 bg-gray-800 text-white text-center px-2 py-1 rounded border border-gray-700 text-sm"
                    />
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentHP',
                        Math.min(player.stats.maxHP, player.stats.currentHP + 5)
                      )}
                      className="bg-green-700 hover:bg-green-800 text-white px-3 py-1 rounded text-sm"
                    >
                      +5
                    </button>
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentHP',
                        Math.min(player.stats.maxHP, player.stats.currentHP + 1)
                      )}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                    >
                      +1
                    </button>
                  </div>
                </div>

                {/* Sanity */}
                <div className="bg-gray-900 p-3 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Sanidade</span>
                    <span className="text-white font-mono">
                      {player.stats.currentSanity}/{player.stats.maxSanity}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentSanity',
                        Math.max(0, player.stats.currentSanity - 1)
                      )}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                    >
                      -1
                    </button>
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentSanity',
                        Math.max(0, player.stats.currentSanity - 5)
                      )}
                      className="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded text-sm"
                    >
                      -5
                    </button>
                    <input
                      type="number"
                      value={player.stats.currentSanity}
                      onChange={(e) => handleStatChange(
                        player.id,
                        'currentSanity',
                        Math.max(0, Math.min(player.stats.maxSanity, parseInt(e.target.value) || 0))
                      )}
                      className="flex-1 bg-gray-800 text-white text-center px-2 py-1 rounded border border-gray-700 text-sm"
                    />
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentSanity',
                        Math.min(player.stats.maxSanity, player.stats.currentSanity + 5)
                      )}
                      className="bg-green-700 hover:bg-green-800 text-white px-3 py-1 rounded text-sm"
                    >
                      +5
                    </button>
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentSanity',
                        Math.min(player.stats.maxSanity, player.stats.currentSanity + 1)
                      )}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                    >
                      +1
                    </button>
                  </div>
                </div>

                {/* PE */}
                <div className="bg-gray-900 p-3 rounded">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">PE</span>
                    <span className="text-white font-mono">
                      {player.stats.currentPE}/{player.stats.maxPE}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentPE',
                        Math.max(0, player.stats.currentPE - 1)
                      )}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                    >
                      -1
                    </button>
                    <input
                      type="number"
                      value={player.stats.currentPE}
                      onChange={(e) => handleStatChange(
                        player.id,
                        'currentPE',
                        Math.max(0, Math.min(player.stats.maxPE, parseInt(e.target.value) || 0))
                      )}
                      className="flex-1 bg-gray-800 text-white text-center px-2 py-1 rounded border border-gray-700 text-sm"
                    />
                    <button
                      onClick={() => handleStatChange(
                        player.id,
                        'currentPE',
                        Math.min(player.stats.maxPE, player.stats.currentPE + 1)
                      )}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                    >
                      +1
                    </button>
                  </div>
                </div>
              </div>

              {/* Status Effects */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-semibold text-gray-300">Efeitos Ativos</h4>
                  <button
                    onClick={() => {
                      setSelectedPlayer(player);
                      setShowEffectModal(true);
                    }}
                    className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-2 py-1 rounded"
                  >
                    Aplicar Efeito
                  </button>
                </div>
                {player.statusEffects.length === 0 ? (
                  <p className="text-gray-500 text-sm">Nenhum efeito ativo</p>
                ) : (
                  <div className="space-y-1">
                    {player.statusEffects.map((effect) => (
                      <div
                        key={effect.id}
                        className={`flex justify-between items-center p-2 rounded text-sm ${
                          effect.type === 'buff' ? 'bg-green-900/30' :
                          effect.type === 'debuff' ? 'bg-red-900/30' :
                          'bg-yellow-900/30'
                        }`}
                      >
                        <div>
                          <span className="text-white font-semibold">{effect.name}</span>
                          {effect.duration > 0 && (
                            <span className="text-gray-400 text-xs ml-2">({effect.duration})</span>
                          )}
                        </div>
                        <button
                          onClick={() => removeStatusEffect(player.id, effect.id)}
                          className="text-red-400 hover:text-red-300 text-xs"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Info */}
              <div className="bg-gray-900 p-2 rounded text-xs text-gray-400">
                <div className="grid grid-cols-5 gap-2 text-center">
                  {Object.entries(player.attributes).map(([key, attr]) => (
                    <div key={key}>
                      <div className="text-gray-500">{key.substring(0, 3).toUpperCase()}</div>
                      <div className="text-white font-bold">{attr.value}</div>
                      <div className={attr.modifier >= 0 ? 'text-green-400' : 'text-red-400'}>
                        {attr.modifier >= 0 ? '+' : ''}{attr.modifier}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Effect Modal */}
      {showEffectModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full border-2 border-purple-600">
            <h3 className="text-2xl font-bold text-purple-400 mb-4">Aplicar Efeito</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">Nome do Efeito</label>
                <input
                  type="text"
                  value={newEffect.name}
                  onChange={(e) => setNewEffect({ ...newEffect, name: e.target.value })}
                  className="w-full bg-gray-900 text-white px-3 py-2 rounded border border-gray-700"
                  placeholder="Ex: Envenenado"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1">Descrição</label>
                <textarea
                  value={newEffect.description}
                  onChange={(e) => setNewEffect({ ...newEffect, description: e.target.value })}
                  className="w-full bg-gray-900 text-white px-3 py-2 rounded border border-gray-700"
                  rows={3}
                  placeholder="Efeito do status..."
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1">Tipo</label>
                <select
                  value={newEffect.type}
                  onChange={(e) => setNewEffect({ ...newEffect, type: e.target.value as any })}
                  className="w-full bg-gray-900 text-white px-3 py-2 rounded border border-gray-700"
                >
                  <option value="buff">Buff (Positivo)</option>
                  <option value="debuff">Debuff (Negativo)</option>
                  <option value="condition">Condição</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-1">Duração (rodadas, -1 = permanente)</label>
                <input
                  type="number"
                  value={newEffect.duration}
                  onChange={(e) => setNewEffect({ ...newEffect, duration: parseInt(e.target.value) })}
                  className="w-full bg-gray-900 text-white px-3 py-2 rounded border border-gray-700"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleApplyEffect}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded font-semibold"
                >
                  Aplicar
                </button>
                <button
                  onClick={() => {
                    setShowEffectModal(false);
                    setNewEffect({ name: '', description: '', duration: 1, type: 'buff' });
                  }}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded font-semibold"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
