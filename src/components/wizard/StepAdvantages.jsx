import DotRating from '../ui/DotRating'
import backgroundList from '../../data/backgrounds.json'

const BACKGROUND_BUDGET = 7

export default function StepAdvantages({
  backgrounds, arete, willpower,
  areteFreebies, willpowerFreebies, freebiesRemaining,
  onUpdateBackground, onUpdateArete, onUpdateWillpower,
}) {
  const spent = backgrounds.slots.reduce((s, slot) => s + slot.rating, 0)
  const remaining = BACKGROUND_BUDGET - spent

  const Btn = ({ onClick, disabled, children }) => (
    <button type="button" onClick={onClick} disabled={disabled}
      className="w-7 h-7 rounded border border-mage-border text-mage-stone hover:text-mage-cream hover:border-mage-gold disabled:opacity-30 disabled:cursor-not-allowed text-sm transition-colors">
      {children}
    </button>
  )

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Advantages</h2>
        <p className="text-mage-stone text-sm">Distribute 7 Background points. You can also raise Arete and Willpower here using Freebie Points — raising Arete now raises your Sphere cap before you pick Spheres.</p>
        <p className="text-xs text-mage-gold mt-2 font-cinzel">Freebie Points remaining: <span className={freebiesRemaining < 0 ? 'text-red-400' : ''}>{freebiesRemaining} / 15</span></p>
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
          <p className="text-mage-stone text-xs mb-3">Caps your Sphere ratings. Starts at 1. Each dot costs 4 Freebie Points. Recommended max 3 at creation.</p>
          <div className="flex items-center gap-3 flex-wrap">
            <DotRating value={arete} max={10} onChange={null} />
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-mage-stone">4 pts/dot</span>
              <Btn onClick={() => onUpdateArete(arete - 1)} disabled={areteFreebies <= 0}>−</Btn>
              <span className="text-mage-cream text-sm w-4 text-center">{arete}</span>
              <Btn onClick={() => onUpdateArete(arete + 1)} disabled={freebiesRemaining < 4 || arete >= 10}>+</Btn>
            </div>
          </div>
          {areteFreebies > 0 && (
            <p className="text-xs text-mage-gold mt-2">{areteFreebies} dot{areteFreebies !== 1 ? 's' : ''} raised with freebies (−{areteFreebies * 4} pts)</p>
          )}
        </div>

        <div className="bg-mage-deep rounded border border-mage-border p-5">
          <h3 className="font-cinzel text-mage-gold mb-1">Willpower</h3>
          <p className="text-mage-stone text-xs mb-3">Inner resolve. Starts at 5. Each dot above 5 costs 1 Freebie Point.</p>
          <div className="flex items-center gap-3 flex-wrap">
            <DotRating value={willpower} max={10} onChange={null} />
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-mage-stone">1 pt/dot</span>
              <Btn onClick={() => onUpdateWillpower(willpower - 1)} disabled={willpowerFreebies <= 0}>−</Btn>
              <span className="text-mage-cream text-sm w-4 text-center">{willpower}</span>
              <Btn onClick={() => onUpdateWillpower(willpower + 1)} disabled={freebiesRemaining < 1 || willpower >= 10}>+</Btn>
            </div>
          </div>
          {willpowerFreebies > 0 && (
            <p className="text-xs text-mage-gold mt-2">{willpowerFreebies} dot{willpowerFreebies !== 1 ? 's' : ''} raised with freebies (−{willpowerFreebies} pts)</p>
          )}
        </div>
      </div>
    </div>
  )
}
