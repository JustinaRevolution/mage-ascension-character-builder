import { useState } from 'react'

const STORAGE_KEY = 'mage-ascension-draft'

export const DEFAULT = {
  meta: {
    name: '', player: '', chronicle: '', cabal: '',
    concept: '',
    nature: '', demeanor: '', essence: '', tradition: '',
  },
  attributes: {
    physical: { strength: 1, dexterity: 1, stamina: 1 },
    social:   { charisma: 1, manipulation: 1, appearance: 1 },
    mental:   { perception: 1, intelligence: 1, wits: 1 },
  },
  attributePriority: { physical: '', social: '', mental: '' },
  abilities: {
    talents: {
      alertness: 0, athletics: 0, awareness: 0, brawl: 0, dodge: 0,
      expression: 0, instruction: 0, intuition: 0, intimidation: 0,
      streetwise: 0, subterfuge: 0,
    },
    skills: {
      do: 0, drive: 0, etiquette: 0, firearms: 0, leadership: 0,
      meditation: 0, melee: 0, research: 0, stealth: 0, survival: 0,
      technology: 0,
    },
    knowledges: {
      computer: 0, cosmology: 0, culture: 0, enigmas: 0, investigation: 0,
      law: 0, linguistics: 0, lore: 0, medicine: 0, occult: 0, science: 0,
    },
  },
  abilityPriority: { talents: '', skills: '', knowledges: '' },
  specialties: [],
  backgrounds: {
    slots: [
      { name: '', rating: 0 },
      { name: '', rating: 0 },
      { name: '', rating: 0 },
      { name: '', rating: 0 },
      { name: '', rating: 0 },
    ],
  },
  spheres: {
    correspondence: 0, entropy: 0, forces: 0, life: 0, matter: 0,
    mind: 0, prime: 0, spirit: 0, time: 0,
  },
  arete: 1,
  willpower: 5,
  quintessence: 0,
  paradox: 0,
  freebiesSpent: {
    attributes: {}, abilities: {}, backgrounds: {},
    arete: 0, willpower: 0, spheres: {}, quintessence: 0,
  },
  notes: '',
}

const save = (next) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}

export default function useCharacter() {
  const [character, setCharacter] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) return structuredClone(DEFAULT)
      return { ...structuredClone(DEFAULT), ...JSON.parse(saved) }
    } catch { return structuredClone(DEFAULT) }
  })

  const updateMeta = (field, value) =>
    setCharacter(c => save({ ...c, meta: { ...c.meta, [field]: value } }))

  const updateAttribute = (cat, attr, value) =>
    setCharacter(c => save({
      ...c,
      attributes: { ...c.attributes, [cat]: { ...c.attributes[cat], [attr]: value } },
    }))

  const setAttributePriority = (cat, level) =>
    setCharacter(c => {
      const current = { ...c.attributePriority }
      // Clear any other category that had this level
      Object.keys(current).forEach(k => { if (current[k] === level) current[k] = '' })
      current[cat] = level
      return save({ ...c, attributePriority: current })
    })

  const updateAbility = (group, ability, value) =>
    setCharacter(c => save({
      ...c,
      abilities: {
        ...c.abilities,
        [group]: { ...c.abilities[group], [ability]: value },
      },
    }))

  const setAbilityPriority = (group, level) =>
    setCharacter(c => {
      const current = { ...c.abilityPriority }
      Object.keys(current).forEach(k => { if (current[k] === level) current[k] = '' })
      current[group] = level
      return save({ ...c, abilityPriority: current })
    })

  const updateBackground = (index, field, value) =>
    setCharacter(c => {
      const slots = c.backgrounds.slots.map((s, i) =>
        i === index ? { ...s, [field]: value } : s
      )
      // Avatar background auto-syncs quintessence
      const avatarSlot = slots.find(s => s.name.toLowerCase() === 'avatar')
      const quintessence = avatarSlot ? avatarSlot.rating : c.quintessence
      return save({ ...c, backgrounds: { slots }, quintessence })
    })

  const updateSphere = (sphere, value) =>
    setCharacter(c => save({ ...c, spheres: { ...c.spheres, [sphere]: value } }))

  const updateArete = (value) =>
    setCharacter(c => save({ ...c, arete: value }))

  const updateWillpower = (value) =>
    setCharacter(c => save({ ...c, willpower: value }))

  const spendFreebie = (category, key, delta) =>
    setCharacter(c => {
      const current = c.freebiesSpent[category]
      const updated = typeof current === 'object'
        ? { ...current, [key]: Math.max(0, (current[key] || 0) + delta) }
        : Math.max(0, (current || 0) + delta)
      return save({ ...c, freebiesSpent: { ...c.freebiesSpent, [category]: updated } })
    })

  const updateNotes = (notes) =>
    setCharacter(c => save({ ...c, notes }))

  const resetCharacter = () =>
    setCharacter(() => {
      localStorage.removeItem(STORAGE_KEY)
      return structuredClone(DEFAULT)
    })

  const importCharacter = (data) => {
    const merged = { ...structuredClone(DEFAULT), ...data }
    setCharacter(save(merged))
  }

  return {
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
  }
}
