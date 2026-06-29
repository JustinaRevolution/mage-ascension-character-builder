import archetypes from '../../data/archetypes.json'
import essences from '../../data/essences.json'
import traditions from '../../data/traditions.json'
import sphereData from '../../data/spheres.json'
import CharacterSheet from '../sheet/CharacterSheet'

const label = (id, list) => list.find(x => x.id === id)?.name || id || '—'
const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '—'
const dotStr = (n) => '●'.repeat(n) + '○'.repeat(Math.max(0, 5 - n))

export default function StepReview({ character, onUpdateNotes }) {
  const { meta, attributes, abilities, backgrounds, spheres, arete, willpower, quintessence, notes } = character
  const tradition = traditions.find(t => t.id === meta.tradition)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-cinzel text-mage-gold mb-1">Review & Character Sheet</h2>
        <p className="text-mage-stone text-sm">Review your character, add notes, then print your sheet.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
        <div className="bg-mage-deep rounded border border-mage-border p-4 space-y-2">
          <h3 className="font-cinzel text-mage-gold mb-3">Concept</h3>
          <p><span className="text-mage-stone">Name:</span> <span className="text-mage-cream">{meta.name || '—'}</span></p>
          <p><span className="text-mage-stone">Player:</span> <span className="text-mage-cream">{meta.player || '—'}</span></p>
          <p><span className="text-mage-stone">Chronicle:</span> <span className="text-mage-cream">{meta.chronicle || '—'}</span></p>
          <p><span className="text-mage-stone">Cabal:</span> <span className="text-mage-cream">{meta.cabal || '—'}</span></p>
          <p><span className="text-mage-stone">Nature:</span> <span className="text-mage-cream">{label(meta.nature, archetypes)}</span></p>
          <p><span className="text-mage-stone">Demeanor:</span> <span className="text-mage-cream">{label(meta.demeanor, archetypes)}</span></p>
          <p><span className="text-mage-stone">Essence:</span> <span className="text-mage-cream">{label(meta.essence, essences)}</span></p>
          <p><span className="text-mage-stone">Tradition:</span> <span className="text-mage-cream">{tradition?.name || '—'}</span></p>
        </div>

        <div className="bg-mage-deep rounded border border-mage-border p-4 space-y-2">
          <h3 className="font-cinzel text-mage-gold mb-3">Advantages</h3>
          <p><span className="text-mage-stone">Arete:</span> <span className="text-mage-cream">{dotStr(arete)}</span></p>
          <p><span className="text-mage-stone">Willpower:</span> <span className="text-mage-cream">{dotStr(willpower)}</span></p>
          <p><span className="text-mage-stone">Quintessence:</span> <span className="text-mage-cream">{quintessence}</span></p>
          <div className="mt-2 space-y-1">
            {backgrounds.slots.filter(s => s.name).map((s, i) => (
              <p key={i}><span className="text-mage-stone">{s.name}:</span> <span className="text-mage-cream">{dotStr(s.rating)}</span></p>
            ))}
          </div>
        </div>

        <div className="bg-mage-deep rounded border border-mage-border p-4">
          <h3 className="font-cinzel text-mage-gold mb-3">Attributes</h3>
          {[
            { label: 'Physical', key: 'physical', attrs: ['strength','dexterity','stamina'] },
            { label: 'Social',   key: 'social',   attrs: ['charisma','manipulation','appearance'] },
            { label: 'Mental',   key: 'mental',   attrs: ['perception','intelligence','wits'] },
          ].map(g => (
            <div key={g.key} className="mb-2">
              <p className="text-mage-gold text-xs font-cinzel mb-1">{g.label}</p>
              {g.attrs.map(a => (
                <p key={a} className="text-sm flex justify-between">
                  <span className="text-mage-stone capitalize">{a}</span>
                  <span className="text-mage-cream font-mono text-xs">{dotStr(attributes[g.key][a])}</span>
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="bg-mage-deep rounded border border-mage-border p-4">
          <h3 className="font-cinzel text-mage-gold mb-3">Spheres</h3>
          {sphereData.map(s => (
            <p key={s.id} className="text-sm flex justify-between">
              <span className="text-mage-stone">{s.sigil} {s.name}</span>
              <span className="text-mage-cream font-mono text-xs">{dotStr(spheres[s.id] || 0)}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="bg-mage-deep rounded border border-mage-border p-4">
        <label className="block text-xs font-cinzel text-mage-gold mb-2 uppercase tracking-widest">Notes</label>
        <textarea
          value={notes}
          onChange={e => onUpdateNotes(e.target.value)}
          rows={4}
          className="w-full bg-mage-void border border-mage-border rounded px-3 py-2 text-mage-cream placeholder-mage-stone focus:border-mage-gold focus:outline-none resize-none text-sm"
          placeholder="Backstory, contacts, notes on your character..."
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => window.print()}
          className="px-6 py-3 bg-mage-gold hover:bg-mage-gold/80 text-mage-void font-cinzel font-bold rounded transition-colors"
        >
          Print Character Sheet
        </button>
      </div>

      <div className="print-only">
        <CharacterSheet character={character} />
      </div>
    </div>
  )
}
