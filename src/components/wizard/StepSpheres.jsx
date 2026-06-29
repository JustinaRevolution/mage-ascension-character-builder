import { useState } from 'react'
import sphereData from '../../data/spheres.json'
import traditions from '../../data/traditions.json'
import DotRating from '../ui/DotRating'

const INITIAL_DOTS = 5 // dots to distribute beyond the free affinity dot

export default function StepSpheres({ spheres, arete, traditionId, onUpdate }) {
  const [openTutorial, setOpenTutorial] = useState(null)

  const tradition = traditions.find(t => t.id === traditionId)
  const affinitySphere = tradition?.affinitySphere || null

  const totalSpent = Object.entries(spheres).reduce((sum, [id, val]) => {
    if (id === affinitySphere) return sum + Math.max(0, val - 1)
    return sum + val
  }, 0)
  const remaining = INITIAL_DOTS - totalSpent

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Spheres</h2>
        <p className="text-mage-stone text-sm">
          Your Affinity Sphere starts at 1 for free. Distribute {INITIAL_DOTS} additional dots across any Spheres.
          No Sphere may exceed your Arete ({arete}), and none may start above 3.
        </p>
        <p className={['text-sm mt-2 font-mono', remaining < 0 ? 'text-red-400' : 'text-mage-gold'].join(' ')}>
          {remaining} dot{remaining !== 1 ? 's' : ''} remaining
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sphereData.map(sphere => {
          const isAffinity = sphere.id === affinitySphere
          const value = spheres[sphere.id] || 0
          const effectiveValue = isAffinity ? Math.max(1, value) : value
          const cap = Math.min(arete, 3)
          const isOpen = openTutorial === sphere.id

          return (
            <div
              key={sphere.id}
              className={[
                'rounded border p-4 space-y-3',
                isAffinity ? 'border-mage-gold bg-mage-deep' : 'border-mage-border bg-mage-deep',
              ].join(' ')}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{sphere.sigil}</span>
                    <span className="font-cinzel text-mage-cream font-semibold">{sphere.name}</span>
                    {isAffinity && (
                      <span className="text-xs px-1.5 py-0.5 bg-mage-gold/20 text-mage-gold rounded border border-mage-gold/50">
                        Affinity
                      </span>
                    )}
                  </div>
                  <p className="text-mage-stone text-xs mt-1">{sphere.description.slice(0, 80)}…</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DotRating
                  value={effectiveValue}
                  max={5}
                  locked={isAffinity && effectiveValue <= 1 && remaining <= 0}
                  onChange={v => {
                    const newVal = Math.max(isAffinity ? 1 : 0, Math.min(cap, v))
                    onUpdate(sphere.id, newVal)
                  }}
                />
                <span className="text-mage-stone text-xs">{effectiveValue}/{cap} max</span>
              </div>

              <button
                type="button"
                onClick={() => setOpenTutorial(isOpen ? null : sphere.id)}
                className="text-xs text-mage-purple hover:text-mage-bright transition-colors"
              >
                {isOpen ? '▲ Hide tutorial' : '▼ What can I do?'}
              </button>

              {isOpen && (
                <div className="border-t border-mage-border pt-3 space-y-1.5">
                  {sphere.ranks.map((desc, i) => (
                    <div key={i} className="flex gap-2 text-xs">
                      <span className="text-mage-gold flex-shrink-0">{'●'.repeat(i + 1)}</span>
                      <span className="text-mage-cream">{desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
