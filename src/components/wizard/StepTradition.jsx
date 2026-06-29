import { useState } from 'react'
import traditions from '../../data/traditions.json'
import spheres from '../../data/spheres.json'

const TRADITION_ORDER = [
  'akashic', 'chorus', 'ecstasy', 'dreamspeakers', 'euthanatos',
  'hermes', 'ether', 'verbena', 'adepts',
]

export default function StepTradition({ tradition, onSelect }) {
  const [expanded, setExpanded] = useState(tradition || null)

  const sorted = TRADITION_ORDER.map(id => traditions.find(t => t.id === id)).filter(Boolean)

  const getSphere = (id) => spheres.find(s => s.id === id)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Tradition</h2>
        <p className="text-mage-stone text-sm">Choose your magical fellowship. Your Tradition shapes your paradigm, your foci, and your Affinity Sphere.</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {sorted.map(t => {
          const sphere = getSphere(t.affinitySphere)
          const isSelected = tradition === t.id
          const isExpanded = expanded === t.id

          return (
            <div
              key={t.id}
              className={[
                'rounded border transition-colors',
                isSelected ? 'border-mage-gold bg-mage-deep' : 'border-mage-border hover:border-mage-stone',
              ].join(' ')}
            >
              <div className="flex items-center gap-3 p-4">
                <button
                  type="button"
                  onClick={() => onSelect(t.id)}
                  className={[
                    'w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors',
                    isSelected ? 'border-mage-gold bg-mage-gold' : 'border-mage-stone',
                  ].join(' ')}
                  aria-label={`Select ${t.name}`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-cinzel font-semibold text-mage-cream">{t.name}</span>
                    {sphere && (
                      <span className="text-xs px-2 py-0.5 rounded bg-mage-purple/30 text-mage-cream border border-mage-purple">
                        {sphere.sigil} {sphere.name}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-mage-stone mt-1 line-clamp-2">{t.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setExpanded(isExpanded ? null : t.id)}
                  className="text-mage-stone hover:text-mage-cream text-xs flex-shrink-0 px-2"
                >
                  {isExpanded ? '▲ Less' : '▼ More'}
                </button>
              </div>

              {isExpanded && (
                <div className="px-4 pb-4 border-t border-mage-border mt-0 space-y-3 text-sm">
                  <div className="pt-3">
                    <span className="text-xs font-cinzel text-mage-gold uppercase tracking-widest">Philosophy</span>
                    <p className="text-mage-cream mt-1">{t.philosophy}</p>
                  </div>
                  <div>
                    <span className="text-xs font-cinzel text-mage-gold uppercase tracking-widest">Style</span>
                    <p className="text-mage-cream mt-1">{t.style}</p>
                  </div>
                  <div>
                    <span className="text-xs font-cinzel text-mage-gold uppercase tracking-widest">Common Foci</span>
                    <p className="text-mage-cream mt-1">{t.foci.join(', ')}</p>
                  </div>
                  {sphere && (
                    <div>
                      <span className="text-xs font-cinzel text-mage-gold uppercase tracking-widest">Affinity Sphere — {sphere.name}</span>
                      <p className="text-mage-cream mt-1">{sphere.description}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
