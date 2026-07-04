import { useState } from 'react'
import useCharacter from './hooks/useCharacter'
import StepIndicator from './components/ui/StepIndicator'
import StepConcept    from './components/wizard/StepConcept'
import StepTradition  from './components/wizard/StepTradition'
import StepAttributes from './components/wizard/StepAttributes'
import StepAbilities  from './components/wizard/StepAbilities'
import StepAdvantages from './components/wizard/StepAdvantages'
import StepSpheres    from './components/wizard/StepSpheres'
import StepFreebies   from './components/wizard/StepFreebies'
import StepReview     from './components/wizard/StepReview'
import CharacterSheet  from './components/sheet/CharacterSheet'

const STEPS = ['Concept','Tradition','Attributes','Abilities','Advantages','Spheres','Freebie Points','Review']

export default function App() {
  const [step, setStep] = useState(0)
  const {
    character,
    updateMeta,
    updateAttribute, setAttributePriority,
    updateAbility, setAbilityPriority,
    updateBackground,
    updateSphere,
    updateArete, updateWillpower,
    spendFreebie,
    updateNotes,
    resetCharacter, importCharacter,
  } = useCharacter()

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${character.meta.name || 'mage'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try { importCharacter(JSON.parse(ev.target.result)) } catch { /* ignore malformed */ }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const canAdvance = () => {
    if (step === 1) return !!character.meta.tradition
    if (step === 2) {
      const budgets = { primary: 5, secondary: 4, tertiary: 3 }
      const p = character.attributePriority
      if (!p.physical || !p.social || !p.mental) return false
      const groups = [
        { key: 'physical', attrs: ['strength','dexterity','stamina'] },
        { key: 'social',   attrs: ['charisma','manipulation','appearance'] },
        { key: 'mental',   attrs: ['perception','intelligence','wits'] },
      ]
      return groups.every(({ key, attrs }) => {
        const spent = attrs.reduce((s, a) => {
          const fb = character.freebiesSpent.attributes?.[a] || 0
          return s + Math.max(0, character.attributes[key][a] - 1 - fb)
        }, 0)
        return spent <= budgets[p[key]]
      })
    }
    if (step === 3) {
      const budgets = { primary: 13, secondary: 9, tertiary: 5 }
      const p = character.abilityPriority
      if (!p.talents || !p.skills || !p.knowledges) return false
      const groups = [
        { key: 'talents',    abilities: ['alertness','athletics','awareness','brawl','dodge','expression','instruction','intuition','intimidation','streetwise','subterfuge'] },
        { key: 'skills',     abilities: ['do','drive','etiquette','firearms','leadership','meditation','melee','research','stealth','survival','technology'] },
        { key: 'knowledges', abilities: ['computer','cosmology','culture','enigmas','investigation','law','linguistics','lore','medicine','occult','science'] },
      ]
      return groups.every(({ key, abilities }) => {
        const spent = abilities.reduce((s, a) => {
          const fb = character.freebiesSpent.abilities?.[a] || 0
          return s + Math.max(0, character.abilities[key][a] - fb)
        }, 0)
        return spent <= budgets[p[key]]
      })
    }
    return true
  }

  const updateAttrAndTrackFreebie = (cat, attr, value) => {
    const delta = value - character.attributes[cat][attr]
    if (delta !== 0) spendFreebie('attributes', attr, delta)
    updateAttribute(cat, attr, value)
  }

  const updateAbilityAndTrackFreebie = (group, ability, value) => {
    const delta = value - character.abilities[group][ability]
    if (delta !== 0) spendFreebie('abilities', ability, delta)
    updateAbility(group, ability, value)
  }

  const updateBackgroundAndTrackFreebie = (index, field, value) => {
    if (field === 'rating') {
      const delta = value - character.backgrounds.slots[index].rating
      if (delta !== 0) spendFreebie('backgrounds', index, delta)
    }
    updateBackground(index, field, value)
  }

  const updateAreteAndTrackFreebie = (value) => {
    const delta = value - character.arete
    if (delta !== 0) spendFreebie('arete', null, delta)
    updateArete(value)
  }

  const updateWillpowerAndTrackFreebie = (value) => {
    const delta = value - character.willpower
    if (delta !== 0) spendFreebie('willpower', null, delta)
    updateWillpower(value)
  }

  const updateSphereAndTrackFreebie = (sphere, value) => {
    const delta = value - character.spheres[sphere]
    if (delta !== 0) spendFreebie('spheres', sphere, delta)
    updateSphere(sphere, value)
  }

  const fs = character.freebiesSpent
  const freebiesSpent =
    Object.values(fs.attributes || {}).reduce((s, v) => s + v * 5, 0) +
    Object.values(fs.abilities  || {}).reduce((s, v) => s + v * 2, 0) +
    Object.values(fs.backgrounds|| {}).reduce((s, v) => s + v * 1, 0) +
    (fs.arete     || 0) * 4 +
    (fs.willpower || 0) * 1 +
    Object.values(fs.spheres || {}).reduce((s, v) => s + v * 7, 0)
  const freebiesRemaining = 15 - freebiesSpent

  const renderStep = () => {
    switch (step) {
      case 0: return <StepConcept meta={character.meta} onChange={updateMeta} />
      case 1: return <StepTradition tradition={character.meta.tradition} onSelect={id => updateMeta('tradition', id)} />
      case 2: return <StepAttributes attributes={character.attributes} priority={character.attributePriority} onUpdate={updateAttribute} onSetPriority={setAttributePriority} />
      case 3: return <StepAbilities abilities={character.abilities} priority={character.abilityPriority} onUpdate={updateAbility} onSetPriority={setAbilityPriority} />
      case 4: return (
        <StepAdvantages
          backgrounds={character.backgrounds}
          arete={character.arete}
          willpower={character.willpower}
          areteFreebies={character.freebiesSpent.arete || 0}
          willpowerFreebies={character.freebiesSpent.willpower || 0}
          freebiesRemaining={freebiesRemaining}
          onUpdateBackground={updateBackground}
          onUpdateArete={updateAreteAndTrackFreebie}
          onUpdateWillpower={updateWillpowerAndTrackFreebie}
        />
      )
      case 5: return <StepSpheres spheres={character.spheres} arete={character.arete} traditionId={character.meta.tradition} onUpdate={updateSphere} />
      case 6: return (
        <StepFreebies
          character={character}
          freebiesRemaining={freebiesRemaining}
          onUpdateAttribute={updateAttrAndTrackFreebie}
          onUpdateAbility={updateAbilityAndTrackFreebie}
          onUpdateBackground={updateBackgroundAndTrackFreebie}
          onUpdateArete={updateAreteAndTrackFreebie}
          onUpdateWillpower={updateWillpowerAndTrackFreebie}
          onUpdateSphere={updateSphereAndTrackFreebie}
        />
      )
      case 7: return <StepReview character={character} onUpdateNotes={updateNotes} />
      default: return null
    }
  }

  return (
    <>
    <div className="no-print min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-cinzel text-mage-gold" style={{ letterSpacing: '0.08em' }}>
            Mage: The Ascension
            <span className="block text-sm text-mage-stone font-normal tracking-normal">Character Generator</span>
          </h1>
          <div className="flex items-center gap-2">
            <button onClick={handleExport} className="text-xs text-mage-stone hover:text-mage-cream border border-mage-border px-2 py-1 rounded transition-colors">Export</button>
            <label className="text-xs text-mage-stone hover:text-mage-cream border border-mage-border px-2 py-1 rounded cursor-pointer transition-colors">
              Import
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button onClick={resetCharacter} className="text-xs text-mage-stone hover:text-mage-cream border border-mage-border px-2 py-1 rounded transition-colors">Start Over</button>
          </div>
        </div>

        <hr className="border-t border-mage-border mb-6" />

        <StepIndicator steps={STEPS} currentStep={step} onGoTo={setStep} />

        <div className="mb-8">{renderStep()}</div>

        <hr className="border-t border-mage-border mb-4" />

        <div className="flex gap-4">
          {step > 0 && (
            <button
              onClick={() => setStep(s => s - 1)}
              className="px-5 py-2 border border-mage-border rounded text-mage-stone hover:text-mage-cream hover:border-mage-stone transition-colors"
            >
              ← Back
            </button>
          )}
          {step < STEPS.length - 1 && (
            <button
              onClick={() => setStep(s => s + 1)}
              disabled={!canAdvance()}
              className="px-5 py-2 bg-mage-purple hover:bg-mage-bright disabled:opacity-40 disabled:cursor-not-allowed rounded text-mage-cream font-cinzel transition-colors"
            >
              Next →
            </button>
          )}
        </div>

        <div className="mt-4 text-xs text-mage-stone">Draft saved automatically.</div>
      </div>
    </div>

    <div className="print-only">
      <CharacterSheet character={character} />
    </div>
    </>
  )
}
