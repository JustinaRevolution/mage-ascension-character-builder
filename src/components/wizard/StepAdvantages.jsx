import DotRating from '../ui/DotRating'
import backgroundList from '../../data/backgrounds.json'

const BACKGROUND_BUDGET = 7

export default function StepAdvantages({ backgrounds, arete, willpower, onUpdateBackground, onUpdateArete, onUpdateWillpower }) {
  const spent = backgrounds.slots.reduce((s, slot) => s + slot.rating, 0)
  const remaining = BACKGROUND_BUDGET - spent

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Advantages</h2>
        <p className="text-mage-stone text-sm">Distribute 7 Background points across up to 5 slots. Arete starts at 1; Willpower starts at 5. Both can be raised with Freebie Points in the next step.</p>
      </div>

      <div className="bg-mage-deep rounded border border-mage-border p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-cinzel text-mage-gold">Backgrounds</h3>
          <span className={['text-xs font-mono', remaining < 0 ? 'text-red-400' : 'text-mage-stone'].join(' ')}>
            {spent}/{BACKGROUND_BUDGET} points spent
          </span>
        </div>

        <p className="text-mage-stone text-xs">Type a background name in each slot, or pick from suggestions below. Avatar rating automatically sets your Quintessence pool.</p>

        <div className="flex flex-wrap gap-1 mb-2">
          {backgroundList.map(b => (
            <button
              key={b.id}
              type="button"
              className="text-xs px-2 py-0.5 rounded border border-mage-border text-mage-stone hover:border-mage-gold hover:text-mage-cream transition-colors"
              onClick={() => {
                const emptySlot = backgrounds.slots.findIndex(s => !s.name)
                if (emptySlot >= 0) onUpdateBackground(emptySlot, 'name', b.name)
              }}
              title={b.description}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {backgrounds.slots.map((slot, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                type="text"
                value={slot.name}
                onChange={e => onUpdateBackground(i, 'name', e.target.value)}
                placeholder={`Background ${i + 1}`}
                className="flex-1 bg-mage-void border border-mage-border rounded px-3 py-1.5 text-sm text-mage-cream placeholder-mage-stone focus:border-mage-gold focus:outline-none"
              />
              <DotRating
                value={slot.rating}
                max={5}
                onChange={v => onUpdateBackground(i, 'rating', v)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-mage-deep rounded border border-mage-border p-5">
          <h3 className="font-cinzel text-mage-gold mb-1">Arete</h3>
          <p className="text-mage-stone text-xs mb-3">Measure of magical mastery. Starts at 1. Caps sphere ratings. Raise with Freebie Points (4 pts/dot). Recommended max 3 at creation.</p>
          <div className="flex items-center gap-3">
            <DotRating value={arete} max={10} onChange={onUpdateArete} />
            <span className="text-mage-stone text-sm">{arete}</span>
          </div>
        </div>

        <div className="bg-mage-deep rounded border border-mage-border p-5">
          <h3 className="font-cinzel text-mage-gold mb-1">Willpower</h3>
          <p className="text-mage-stone text-xs mb-3">Inner resolve. Starts at 5. Raise with Freebie Points (1 pt/dot).</p>
          <div className="flex items-center gap-3">
            <DotRating value={willpower} max={10} onChange={onUpdateWillpower} />
            <span className="text-mage-stone text-sm">{willpower}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
