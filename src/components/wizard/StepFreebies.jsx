import DotRating from '../ui/DotRating'
import traditions from '../../data/traditions.json'
import sphereData from '../../data/spheres.json'

const TOTAL_FREEBIES = 15
const COSTS = {
  attributes: 5,
  abilities: 2,
  backgrounds: 1,
  arete: 4,
  willpower: 1,
  spheres: 7,
}

const ATTR_GROUPS = [
  { key: 'physical', attrs: ['strength', 'dexterity', 'stamina'] },
  { key: 'social',   attrs: ['charisma', 'manipulation', 'appearance'] },
  { key: 'mental',   attrs: ['perception', 'intelligence', 'wits'] },
]

const ABILITY_GROUPS = [
  { key: 'talents',    abilities: ['alertness','athletics','awareness','brawl','dodge','expression','instruction','intuition','intimidation','streetwise','subterfuge'] },
  { key: 'skills',     abilities: ['do','drive','etiquette','firearms','leadership','meditation','melee','research','stealth','survival','technology'] },
  { key: 'knowledges', abilities: ['computer','cosmology','culture','enigmas','investigation','law','linguistics','lore','medicine','occult','science'] },
]

const cap = (label) => label === 'do' ? 'Do' : label.charAt(0).toUpperCase() + label.slice(1)

export default function StepFreebies({
  character,
  onUpdateAttribute, onUpdateAbility, onUpdateBackground,
  onUpdateArete, onUpdateWillpower, onUpdateSphere,
}) {
  const { freebiesSpent, attributes, abilities, backgrounds, arete, willpower, spheres, meta } = character

  const tradition = traditions.find(t => t.id === meta.tradition)
  const affinitySphere = tradition?.affinitySphere || null

  const totalSpent =
    Object.entries(freebiesSpent.attributes || {}).reduce((s, [, v]) => s + v * COSTS.attributes, 0) +
    Object.entries(freebiesSpent.abilities  || {}).reduce((s, [, v]) => s + v * COSTS.abilities, 0) +
    Object.entries(freebiesSpent.backgrounds|| {}).reduce((s, [, v]) => s + v * COSTS.backgrounds, 0) +
    (freebiesSpent.arete     || 0) * COSTS.arete +
    (freebiesSpent.willpower || 0) * COSTS.willpower +
    Object.entries(freebiesSpent.spheres || {}).reduce((s, [, v]) => s + v * COSTS.spheres, 0)

  const remaining = TOTAL_FREEBIES - totalSpent

  const Section = ({ title, children }) => (
    <div className="bg-mage-deep rounded border border-mage-border p-4 space-y-3">
      <h3 className="font-cinzel text-mage-gold text-sm uppercase tracking-widest">{title}</h3>
      {children}
    </div>
  )

  const Row = ({ label, current, max, spent, onInc, onDec }) => (
    <div className="flex items-center gap-3">
      <span className="text-mage-cream text-sm flex-1 capitalize">{label}</span>
      <DotRating value={current} max={max} onChange={null} />
      <div className="flex items-center gap-1">
        <button onClick={onDec} disabled={spent <= 0} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">−</button>
        <span className="text-xs text-mage-stone w-4 text-center">{spent}</span>
        <button onClick={onInc} disabled={remaining <= 0 || current >= max} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">+</button>
      </div>
      <span className="text-xs text-mage-stone w-12 text-right">{spent > 0 ? `−${spent * (COSTS[label] || 0)}pts` : ''}</span>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Freebie Points</h2>
        <p className="text-mage-stone text-sm">15 points to spend however you like. Spheres cost 7 pts/dot. Attributes 5, Abilities 2, Backgrounds 1, Arete 4, Willpower 1.</p>
        <div className={['mt-3 text-lg font-cinzel font-bold', remaining < 0 ? 'text-red-400' : 'text-mage-gold'].join(' ')}>
          {remaining} / {TOTAL_FREEBIES} points remaining
        </div>
      </div>

      <Section title={`Attributes (${COSTS.attributes} pts/dot)`}>
        {ATTR_GROUPS.map(g => g.attrs.map(a => {
          const fb = (freebiesSpent.attributes?.[a] || 0)
          const cur = attributes[g.key][a]
          return (
            <div key={a} className="flex items-center gap-3">
              <span className="text-mage-cream text-sm flex-1 capitalize">{a}</span>
              <DotRating value={cur} max={5} onChange={null} />
              <div className="flex items-center gap-1">
                <button onClick={() => { if (fb > 0) { onUpdateAttribute(g.key, a, cur - 1) } }}
                  disabled={fb <= 0} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">−</button>
                <span className="text-xs text-mage-stone w-4 text-center">{fb}</span>
                <button onClick={() => { if (remaining >= COSTS.attributes && cur < 5) { onUpdateAttribute(g.key, a, cur + 1) } }}
                  disabled={remaining < COSTS.attributes || cur >= 5} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">+</button>
              </div>
            </div>
          )
        }))}
      </Section>

      <Section title={`Abilities (${COSTS.abilities} pts/dot)`}>
        {ABILITY_GROUPS.map(g => g.abilities.map(a => {
          const fb = freebiesSpent.abilities?.[a] || 0
          const cur = abilities[g.key][a]
          return (
            <div key={a} className="flex items-center gap-3">
              <span className="text-mage-cream text-sm flex-1 capitalize">{cap(a)}</span>
              <DotRating value={cur} max={5} onChange={null} />
              <div className="flex items-center gap-1">
                <button onClick={() => { if (fb > 0) { onUpdateAbility(g.key, a, cur - 1) } }}
                  disabled={fb <= 0} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">−</button>
                <span className="text-xs text-mage-stone w-4 text-center">{fb}</span>
                <button onClick={() => { if (remaining >= COSTS.abilities && cur < 5) { onUpdateAbility(g.key, a, cur + 1) } }}
                  disabled={remaining < COSTS.abilities || cur >= 5} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">+</button>
              </div>
            </div>
          )
        }))}
      </Section>

      <Section title={`Backgrounds (${COSTS.backgrounds} pt/dot)`}>
        {backgrounds.slots.map((slot, i) => {
          if (!slot.name) return null
          const fb = freebiesSpent.backgrounds?.[i] || 0
          const cur = slot.rating
          return (
            <div key={i} className="flex items-center gap-3">
              <span className="text-mage-cream text-sm flex-1">{slot.name}</span>
              <DotRating value={cur} max={5} onChange={null} />
              <div className="flex items-center gap-1">
                <button onClick={() => { if (fb > 0) onUpdateBackground(i, 'rating', cur - 1) }}
                  disabled={fb <= 0} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">−</button>
                <span className="text-xs text-mage-stone w-4 text-center">{fb}</span>
                <button onClick={() => { if (remaining >= COSTS.backgrounds && cur < 5) onUpdateBackground(i, 'rating', cur + 1) }}
                  disabled={remaining < COSTS.backgrounds || cur >= 5} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">+</button>
              </div>
            </div>
          )
        }).filter(Boolean)}
      </Section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Section title={`Arete (${COSTS.arete} pts/dot)`}>
          <div className="flex items-center gap-3">
            <DotRating value={arete} max={10} onChange={null} />
            <div className="flex items-center gap-1 ml-auto">
              <button onClick={() => { const fb = freebiesSpent.arete || 0; if (fb > 0) onUpdateArete(arete - 1) }}
                disabled={!(freebiesSpent.arete > 0)} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">−</button>
              <button onClick={() => { if (remaining >= COSTS.arete && arete < 10) onUpdateArete(arete + 1) }}
                disabled={remaining < COSTS.arete || arete >= 10} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">+</button>
            </div>
          </div>
        </Section>

        <Section title={`Willpower (${COSTS.willpower} pt/dot)`}>
          <div className="flex items-center gap-3">
            <DotRating value={willpower} max={10} onChange={null} />
            <div className="flex items-center gap-1 ml-auto">
              <button onClick={() => { const fb = freebiesSpent.willpower || 0; if (fb > 0) onUpdateWillpower(willpower - 1) }}
                disabled={!(freebiesSpent.willpower > 0)} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">−</button>
              <button onClick={() => { if (remaining >= COSTS.willpower && willpower < 10) onUpdateWillpower(willpower + 1) }}
                disabled={remaining < COSTS.willpower || willpower >= 10} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">+</button>
            </div>
          </div>
        </Section>
      </div>

      <Section title={`Spheres (${COSTS.spheres} pts/dot)`}>
        {sphereData.map(s => {
          const isAffinity = s.id === affinitySphere
          const fb = freebiesSpent.spheres?.[s.id] || 0
          const cur = spheres[s.id] || 0
          const spCap = Math.min(arete, 5)
          return (
            <div key={s.id} className="flex items-center gap-3">
              <span className="text-mage-cream text-sm flex-1">
                {s.sigil} {s.name}
                {isAffinity && <span className="text-mage-gold text-xs ml-1">(Affinity)</span>}
              </span>
              <DotRating value={cur} max={5} onChange={null} />
              <div className="flex items-center gap-1">
                <button onClick={() => { if (fb > 0) onUpdateSphere(s.id, cur - 1) }}
                  disabled={fb <= 0 || (isAffinity && cur <= 1)} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">−</button>
                <span className="text-xs text-mage-stone w-4 text-center">{fb}</span>
                <button onClick={() => { if (remaining >= COSTS.spheres && cur < spCap) onUpdateSphere(s.id, cur + 1) }}
                  disabled={remaining < COSTS.spheres || cur >= spCap} className="w-6 h-6 rounded border border-mage-border text-mage-stone hover:text-mage-cream disabled:opacity-30 text-xs">+</button>
              </div>
            </div>
          )
        })}
      </Section>
    </div>
  )
}
