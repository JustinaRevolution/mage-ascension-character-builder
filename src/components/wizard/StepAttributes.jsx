import DotRating from '../ui/DotRating'

const GROUPS = [
  { key: 'physical', label: 'Physical', attrs: ['strength', 'dexterity', 'stamina'] },
  { key: 'social',   label: 'Social',   attrs: ['charisma', 'manipulation', 'appearance'] },
  { key: 'mental',   label: 'Mental',   attrs: ['perception', 'intelligence', 'wits'] },
]

const BUDGETS = { primary: 5, secondary: 4, tertiary: 3 }
const LEVELS = ['primary', 'secondary', 'tertiary']

export default function StepAttributes({ attributes, priority, onUpdate, onSetPriority }) {
  const spent = (key) =>
    GROUPS.find(g => g.key === key).attrs.reduce((s, a) => s + (attributes[key][a] - 1), 0)

  const budget = (key) => BUDGETS[priority[key]] ?? 0

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Attributes</h2>
        <p className="text-mage-stone text-sm">Assign priorities, then distribute dots. Primary = 5 dots, Secondary = 4, Tertiary = 3. All attributes start at 1.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4 bg-mage-deep rounded border border-mage-border">
        {GROUPS.map(g => (
          <div key={g.key} className="text-center">
            <p className="text-xs font-cinzel text-mage-gold uppercase tracking-widest mb-2">{g.label}</p>
            <div className="flex justify-center gap-1">
              {LEVELS.map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onSetPriority(g.key, lvl)}
                  className={[
                    'px-2 py-1 rounded text-xs border capitalize transition-colors',
                    priority[g.key] === lvl
                      ? 'border-mage-gold bg-mage-purple text-mage-cream'
                      : 'border-mage-border text-mage-stone hover:border-mage-stone',
                  ].join(' ')}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {GROUPS.map(g => {
          const s = spent(g.key)
          const b = budget(g.key)
          const over = s > b
          return (
            <div key={g.key} className="bg-mage-deep rounded border border-mage-border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-cinzel text-mage-gold">{g.label}</h3>
                <span className={['text-xs font-mono', over ? 'text-red-400' : 'text-mage-stone'].join(' ')}>
                  {s}/{b} dots
                </span>
              </div>
              {g.attrs.map(attr => (
                <div key={attr} className="flex items-center justify-between gap-2">
                  <span className="text-mage-cream capitalize text-sm">{attr}</span>
                  <DotRating
                    value={attributes[g.key][attr]}
                    max={5}
                    onChange={v => onUpdate(g.key, attr, Math.max(1, v))}
                  />
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
