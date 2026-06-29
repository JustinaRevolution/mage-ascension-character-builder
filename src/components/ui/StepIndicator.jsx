export default function StepIndicator({ steps, currentStep, onGoTo }) {
  return (
    <nav className="flex items-center gap-1 mb-8 flex-wrap" aria-label="Wizard steps">
      {steps.map((label, i) => {
        const done = i < currentStep
        const active = i === currentStep
        return (
          <div key={i} className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => i < currentStep && onGoTo(i)}
              disabled={i >= currentStep}
              className={[
                'flex items-center gap-1.5 px-2 py-1 rounded text-xs font-cinzel transition-colors',
                active
                  ? 'text-mage-gold border border-mage-gold bg-mage-deep'
                  : done
                    ? 'text-mage-cream border border-mage-border cursor-pointer hover:border-mage-stone'
                    : 'text-mage-stone border border-transparent cursor-default',
              ].join(' ')}
              aria-current={active ? 'step' : undefined}
            >
              <span className={[
                'w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold',
                active ? 'bg-mage-gold text-mage-void' : done ? 'bg-mage-border text-mage-cream' : 'bg-transparent text-mage-stone',
              ].join(' ')}>
                {done ? '✓' : i + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </button>
            {i < steps.length - 1 && (
              <span className="text-mage-border text-xs">›</span>
            )}
          </div>
        )
      })}
    </nav>
  )
}
