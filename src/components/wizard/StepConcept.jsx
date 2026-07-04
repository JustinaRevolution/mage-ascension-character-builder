import archetypes from '../../data/archetypes.json'
import essences from '../../data/essences.json'

export default function StepConcept({ meta, onChange }) {
  const textField = (label, field) => (
    <div>
      <label className="block text-xs font-cinzel text-mage-gold mb-1 uppercase tracking-widest">{label}</label>
      <input
        type="text"
        value={meta[field] || ''}
        onChange={e => onChange(field, e.target.value)}
        className="w-full bg-mage-deep border border-mage-border rounded px-3 py-2 text-mage-cream placeholder-mage-stone focus:border-mage-gold focus:outline-none"
        placeholder={label}
      />
    </div>
  )

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Concept</h2>
        <p className="text-mage-stone text-sm">Who are you, before the Awakening changed everything?</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {textField('Name', 'name')}
        {textField('Player', 'player')}
        {textField('Chronicle', 'chronicle')}
        {textField('Cabal', 'cabal')}
      </div>

      <div>
        <label className="block text-xs font-cinzel text-mage-gold mb-1 uppercase tracking-widest">Concept</label>
        <input
          type="text"
          value={meta.concept || ''}
          onChange={e => onChange('concept', e.target.value)}
          className="w-full bg-mage-deep border border-mage-border rounded px-3 py-2 text-mage-cream placeholder-mage-stone focus:border-mage-gold focus:outline-none"
          placeholder="A brief description of who this mage is — e.g. 'Wandering scholar seeking forbidden truths'"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-cinzel text-mage-gold mb-2 uppercase tracking-widest">Nature</label>
          <p className="text-mage-stone text-xs mb-3">Your true inner self — how you regain Willpower.</p>
          <div className="grid grid-cols-1 gap-1 max-h-64 overflow-y-auto pr-1">
            {archetypes.map(a => (
              <button
                key={a.id}
                type="button"
                onClick={() => onChange('nature', a.id)}
                className={[
                  'text-left px-3 py-2 rounded border text-sm transition-colors',
                  meta.nature === a.id
                    ? 'border-mage-gold bg-mage-deep text-mage-cream'
                    : 'border-mage-border text-mage-stone hover:border-mage-stone hover:text-mage-cream',
                ].join(' ')}
              >
                <span className="font-semibold text-mage-cream">{a.name}</span>
                <span className="block text-xs text-mage-stone mt-0.5">{a.description}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-cinzel text-mage-gold mb-2 uppercase tracking-widest">Demeanor</label>
          <p className="text-mage-stone text-xs mb-3">The face you show the world — your social mask.</p>
          <div className="grid grid-cols-1 gap-1 max-h-64 overflow-y-auto pr-1">
            {archetypes.map(a => (
              <button
                key={a.id}
                type="button"
                onClick={() => onChange('demeanor', a.id)}
                className={[
                  'text-left px-3 py-2 rounded border text-sm transition-colors',
                  meta.demeanor === a.id
                    ? 'border-mage-gold bg-mage-deep text-mage-cream'
                    : 'border-mage-border text-mage-stone hover:border-mage-stone hover:text-mage-cream',
                ].join(' ')}
              >
                <span className="font-semibold text-mage-cream">{a.name}</span>
                <span className="block text-xs text-mage-stone mt-0.5">{a.description}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-cinzel text-mage-gold mb-2 uppercase tracking-widest">Essence</label>
        <p className="text-mage-stone text-xs mb-3">The nature of your Avatar — how your magic feels at its core.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {essences.map(e => (
            <button
              key={e.id}
              type="button"
              onClick={() => onChange('essence', e.id)}
              className={[
                'text-left px-4 py-3 rounded border transition-colors',
                meta.essence === e.id
                  ? 'border-mage-gold bg-mage-deep text-mage-cream'
                  : 'border-mage-border text-mage-stone hover:border-mage-stone hover:text-mage-cream',
              ].join(' ')}
            >
              <span className="font-cinzel font-semibold text-mage-cream block">{e.name}</span>
              <span className="text-xs text-mage-stone mt-1 block">{e.description}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
