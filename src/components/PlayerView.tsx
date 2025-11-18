import type { Character } from '../types/character';

interface PlayerViewProps {
  character: Character;
}

export function PlayerView({ character }: PlayerViewProps) {
  const getStatBarColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage > 66) return 'bg-green-500';
    if (percentage > 33) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gray-800 rounded-lg p-6 border-2 border-red-900">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-red-500">{character.name}</h1>
            <div className="flex gap-4 mt-2 text-gray-300">
              <span>Classe: <span className="text-white">{character.class}</span></span>
              <span>Origem: <span className="text-white">{character.origin}</span></span>
              <span>NEX: <span className="text-white">{character.nex}%</span></span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attributes */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Atributos</h2>
          <div className="space-y-3">
            {Object.values(character.attributes).map((attr) => (
              <div key={attr.name} className="flex justify-between items-center bg-gray-900 p-3 rounded">
                <span className="text-gray-300">{attr.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-white">{attr.value}</span>
                  <span className={`text-lg ${attr.modifier >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ({attr.modifier >= 0 ? '+' : ''}{attr.modifier})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Status</h2>
          <div className="space-y-4">
            {/* HP */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-300">Pontos de Vida</span>
                <span className="text-white">{character.stats.currentHP}/{character.stats.maxHP}</span>
              </div>
              <div className="w-full bg-gray-900 rounded-full h-4 overflow-hidden">
                <div
                  className={`h-full transition-all ${getStatBarColor(character.stats.currentHP, character.stats.maxHP)}`}
                  style={{ width: `${(character.stats.currentHP / character.stats.maxHP) * 100}%` }}
                />
              </div>
            </div>

            {/* Sanity */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-300">Sanidade</span>
                <span className="text-white">{character.stats.currentSanity}/{character.stats.maxSanity}</span>
              </div>
              <div className="w-full bg-gray-900 rounded-full h-4 overflow-hidden">
                <div
                  className={`h-full transition-all ${getStatBarColor(character.stats.currentSanity, character.stats.maxSanity)}`}
                  style={{ width: `${(character.stats.currentSanity / character.stats.maxSanity) * 100}%` }}
                />
              </div>
            </div>

            {/* PE */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-300">Pontos de Esforço</span>
                <span className="text-white">{character.stats.currentPE}/{character.stats.maxPE}</span>
              </div>
              <div className="w-full bg-gray-900 rounded-full h-4 overflow-hidden">
                <div
                  className={`h-full transition-all bg-blue-500`}
                  style={{ width: `${(character.stats.currentPE / character.stats.maxPE) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Status Effects */}
          {character.statusEffects.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xl font-bold text-red-400 mb-2">Efeitos Ativos</h3>
              <div className="space-y-2">
                {character.statusEffects.map((effect) => (
                  <div
                    key={effect.id}
                    className={`p-2 rounded ${
                      effect.type === 'buff' ? 'bg-green-900/30 border border-green-700' :
                      effect.type === 'debuff' ? 'bg-red-900/30 border border-red-700' :
                      'bg-yellow-900/30 border border-yellow-700'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-white">{effect.name}</span>
                      {effect.duration > 0 && (
                        <span className="text-xs text-gray-400">{effect.duration} rodadas</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-300 mt-1">{effect.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Skills */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 lg:col-span-1">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Perícias</h2>
          <div className="space-y-1 max-h-96 overflow-y-auto">
            {character.skills.map((skill, idx) => {
              const attr = character.attributes[skill.attribute];
              const bonus = skill.trained ? attr.modifier + 2 : attr.modifier;
              return (
                <div
                  key={idx}
                  className={`flex justify-between items-center p-2 rounded ${
                    skill.trained ? 'bg-gray-900 text-white' : 'bg-gray-800/50 text-gray-400'
                  }`}
                >
                  <span className="text-sm">
                    {skill.trained && <span className="text-yellow-500">★ </span>}
                    {skill.name}
                  </span>
                  <span className="font-mono text-sm">
                    {bonus >= 0 ? '+' : ''}{bonus}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Powers */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Poderes & Rituais</h2>
          {character.powers.length === 0 ? (
            <p className="text-gray-400">Nenhum poder aprendido</p>
          ) : (
            <div className="space-y-3">
              {character.powers.map((power) => (
                <div key={power.id} className="bg-gray-900 p-4 rounded border border-purple-900">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-purple-400">{power.name}</h3>
                    <div className="flex gap-2 text-sm">
                      <span className="bg-purple-900 px-2 py-1 rounded">Círculo {power.circle}</span>
                      <span className="bg-blue-900 px-2 py-1 rounded">{power.cost} PE</span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-2">{power.description}</p>
                  <div className="flex gap-4 text-xs text-gray-400">
                    {power.damage && <span>Dano: {power.damage}</span>}
                    {power.range && <span>Alcance: {power.range}</span>}
                    {power.duration && <span>Duração: {power.duration}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Inventory */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Inventário</h2>
          {character.inventory.length === 0 ? (
            <p className="text-gray-400">Nenhum item</p>
          ) : (
            <div className="space-y-2">
              {character.inventory.map((item) => (
                <div key={item.id} className="bg-gray-900 p-3 rounded flex justify-between items-center">
                  <div>
                    <span className="text-white font-semibold">{item.name}</span>
                    <span className="text-gray-400 text-sm ml-2">x{item.quantity}</span>
                    {item.description && (
                      <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                    )}
                  </div>
                  {item.damage && (
                    <span className="text-red-400 font-mono text-sm">{item.damage}</span>
                  )}
                  {item.defense && (
                    <span className="text-blue-400 font-mono text-sm">+{item.defense} Def</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Notes */}
      {character.notes && (
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Anotações</h2>
          <p className="text-gray-300 whitespace-pre-wrap">{character.notes}</p>
        </div>
      )}
    </div>
  );
}
