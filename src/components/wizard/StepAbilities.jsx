import DotRating from '../ui/DotRating'

const GROUPS = [
  {
    key: 'talents', label: 'Talents',
    abilities: ['alertness','athletics','awareness','brawl','dodge','expression','instruction','intuition','intimidation','streetwise','subterfuge'],
  },
  {
    key: 'skills', label: 'Skills',
    abilities: ['do','drive','etiquette','firearms','leadership','meditation','melee','research','stealth','survival','technology'],
  },
  {
    key: 'knowledges', label: 'Knowledges',
    abilities: ['computer','cosmology','culture','enigmas','investigation','law','linguistics','lore','medicine','occult','science'],
  },
]

const BUDGETS = { primary: 13, secondary: 9, tertiary: 5 }
const LEVELS = ['primary', 'secondary', 'tertiary']
const STEP_MAX = 3

const label = (s) => s === 'do' ? 'Do' : s.charAt(0).toUpperCase() + s.slice(1)

export default function StepAbilities({ abilities, priority, onUpdate, onSetPriority }) {
  const spent = (key) =>
    GROUPS.find(g => g.key === key).abilities.reduce((s, a) => s + abilities[key][a], 0)

  const budget = (key) => BUDGETS[priority[key]] ?? 0

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Abilities</h2>
        <p className="text-mage-stone text-sm">Assign priorities, then distribute dots. Primary = 13, Secondary = 9, Tertiary = 5. Max 3 per ability at this stage.</p>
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
            <div key={g.key} className="bg-mage-deep rounded border border-mage-border p-4 space-y-2">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-cinzel text-mage-gold">{g.label}</h3>
                <span className={['text-xs font-mono', over ? 'text-red-400' : 'text-mage-stone'].join(' ')}>
                  {s}/{b} dots
                </span>
              </div>
              {g.abilities.map(a => (
                <div key={a} className="flex items-center justify-between gap-2">
                  <span className="text-mage-cream capitalize text-sm">{label(a)}</span>
                  <DotRating
                    value={abilities[g.key][a]}
                    max={STEP_MAX}
                    onChange={v => onUpdate(g.key, a, v)}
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
