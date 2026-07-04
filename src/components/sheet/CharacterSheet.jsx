import archetypes from '../../data/archetypes.json'
import essences from '../../data/essences.json'
import traditions from '../../data/traditions.json'
import sphereData from '../../data/spheres.json'

const label = (id, list) => list.find(x => x.id === id)?.name || ''
const Dots = ({ value, max = 5 }) => (
  <span style={{ letterSpacing: '2px', fontSize: '10px' }}>
    {'●'.repeat(value)}{'○'.repeat(Math.max(0, max - value))}
  </span>
)

const HEALTH = ['Bruised', 'Hurt', 'Injured', 'Wounded', 'Mauled', 'Crippled', 'Incapacitated']
const PENALTY = ['—', '−1', '−1', '−2', '−2', '−5', 'Incap']

export default function CharacterSheet({ character }) {
  const { meta, attributes, abilities, backgrounds, spheres, arete, willpower, quintessence, paradox, notes } = character
  const tradition = traditions.find(t => t.id === meta.tradition)

  const s = {
    page: { width: '8.5in', minHeight: '11in', margin: '0 auto', padding: '0.5in', background: 'white', color: 'black', fontFamily: 'serif', fontSize: '9pt', lineHeight: '1.3' },
    header: { borderBottom: '2px solid #7A6010', marginBottom: '8px', paddingBottom: '6px' },
    title: { fontFamily: 'Cinzel, serif', fontSize: '18pt', fontWeight: 'bold', color: '#5B2A9E', letterSpacing: '3px' },
    subtitle: { fontFamily: 'Cinzel, serif', fontSize: '10pt', color: '#7A6010', letterSpacing: '2px' },
    sectionHeader: { fontFamily: 'Cinzel, serif', fontSize: '8pt', fontWeight: 'bold', color: '#5B2A9E', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #7A6010', marginBottom: '4px', paddingBottom: '1px' },
    metaRow: { display: 'flex', gap: '16px', marginBottom: '4px', fontSize: '8.5pt' },
    metaField: { flex: 1, borderBottom: '1px dotted #8C7A60', paddingBottom: '1px' },
    metaLabel: { fontSize: '6.5pt', color: '#8C7A60', textTransform: 'uppercase', letterSpacing: '0.5px' },
    col3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' },
    col2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
    traitRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px', fontSize: '8.5pt' },
    groupLabel: { fontFamily: 'Cinzel, serif', fontSize: '7.5pt', color: '#7A6010', marginBottom: '3px', textAlign: 'center' },
    box: { border: '1px solid #C8A020', borderRadius: '3px', padding: '6px', marginBottom: '8px' },
    healthRow: { display: 'flex', justifyContent: 'space-between', fontSize: '8pt', marginBottom: '2px' },
  }

  const MetaField = ({ label: lbl, value }) => (
    <div style={s.metaField}>
      <div style={s.metaLabel}>{lbl}</div>
      <div>{value || ' '}</div>
    </div>
  )

  const AttrGroup = ({ groupLabel, group, attrList }) => (
    <div style={s.box}>
      <div style={s.groupLabel}>{groupLabel}</div>
      {attrList.map(a => (
        <div key={a} style={s.traitRow}>
          <span style={{ textTransform: 'capitalize' }}>{a}</span>
          <Dots value={attributes[group][a]} />
        </div>
      ))}
    </div>
  )

  const AbilityGroup = ({ groupLabel, group, abilityList }) => (
    <div style={s.box}>
      <div style={s.groupLabel}>{groupLabel}</div>
      {abilityList.map(a => (
        <div key={a} style={s.traitRow}>
          <span style={{ textTransform: 'capitalize' }}>{a === 'do' ? 'Do' : a}</span>
          <Dots value={abilities[group][a]} />
        </div>
      ))}
    </div>
  )

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            <div style={s.title}>MAGE</div>
            <div style={s.subtitle}>The Ascension</div>
          </div>
          <div style={{ textAlign: 'right', fontSize: '7pt', color: '#8C7A60' }}>
            {tradition?.name || ''}
          </div>
        </div>
      </div>

      <div style={s.metaRow}>
        <MetaField label="Name" value={meta.name} />
        <MetaField label="Player" value={meta.player} />
        <MetaField label="Chronicle" value={meta.chronicle} />
      </div>
      <div style={s.metaRow}>
        <MetaField label="Nature" value={label(meta.nature, archetypes)} />
        <MetaField label="Essence" value={label(meta.essence, essences)} />
        <MetaField label="Demeanor" value={label(meta.demeanor, archetypes)} />
      </div>
      <div style={{ ...s.metaRow, marginBottom: '10px' }}>
        <MetaField label="Tradition" value={tradition?.name} />
        <MetaField label="Cabal" value={meta.cabal} />
        <MetaField label="Concept" value={meta.concept} />
      </div>

      {/* Attributes */}
      <div style={s.sectionHeader}>Attributes</div>
      <div style={s.col3}>
        <AttrGroup groupLabel="Physical" group="physical" attrList={['strength','dexterity','stamina']} />
        <AttrGroup groupLabel="Social"   group="social"   attrList={['charisma','manipulation','appearance']} />
        <AttrGroup groupLabel="Mental"   group="mental"   attrList={['perception','intelligence','wits']} />
      </div>

      {/* Abilities */}
      <div style={s.sectionHeader}>Abilities</div>
      <div style={s.col3}>
        <AbilityGroup groupLabel="Talents" group="talents" abilityList={['alertness','athletics','awareness','brawl','dodge','expression','instruction','intuition','intimidation','streetwise','subterfuge']} />
        <AbilityGroup groupLabel="Skills"  group="skills"  abilityList={['do','drive','etiquette','firearms','leadership','meditation','melee','research','stealth','survival','technology']} />
        <AbilityGroup groupLabel="Knowledges" group="knowledges" abilityList={['computer','cosmology','culture','enigmas','investigation','law','linguistics','lore','medicine','occult','science']} />
      </div>

      {/* Spheres + Advantages */}
      <div style={s.col2}>
        <div>
          <div style={s.sectionHeader}>Spheres</div>
          <div style={s.box}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 12px' }}>
              {sphereData.map(sp => (
                <div key={sp.id} style={s.traitRow}>
                  <span>{sp.sigil} {sp.name}</span>
                  <Dots value={spheres[sp.id] || 0} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div style={s.sectionHeader}>Advantages</div>
          <div style={s.box}>
            <div style={{ ...s.metaLabel, marginBottom: '4px' }}>Backgrounds</div>
            {backgrounds.slots.map((slot, i) => (
              <div key={i} style={s.traitRow}>
                <span>{slot.name || '_______________'}</span>
                <Dots value={slot.rating} />
              </div>
            ))}
            <div style={{ marginTop: '6px', ...s.traitRow }}>
              <span>Arete</span><Dots value={arete} max={10} />
            </div>
            <div style={s.traitRow}>
              <span>Willpower</span><Dots value={willpower} max={10} />
            </div>
            <div style={s.traitRow}>
              <span>Quintessence</span>
              <span style={{ fontFamily: 'monospace', fontSize: '8pt' }}>{quintessence}</span>
            </div>
            <div style={s.traitRow}>
              <span>Paradox</span>
              <span style={{ fontFamily: 'monospace', fontSize: '8pt' }}>0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Health */}
      <div style={s.col2}>
        <div>
          <div style={s.sectionHeader}>Health</div>
          <div style={s.box}>
            {HEALTH.map((level, i) => (
              <div key={level} style={s.healthRow}>
                <span>{level}</span>
                <span style={{ color: '#8C7A60', fontSize: '7pt' }}>{PENALTY[i]}</span>
                <span style={{ border: '1px solid #7A6010', width: '14px', height: '14px', display: 'inline-block' }} />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={s.sectionHeader}>Experience</div>
          <div style={{ ...s.box, minHeight: '80px' }} />
          {notes && (
            <>
              <div style={s.sectionHeader}>Notes</div>
              <div style={{ ...s.box, fontSize: '7.5pt', whiteSpace: 'pre-wrap' }}>{notes}</div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
