export default function DotRating({ value, max = 5, onChange, locked = false, size = 'md' }) {
  const sz = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'
  return (
    <div className="flex gap-1 items-center">
      {Array.from({ length: max }, (_, i) => {
        const filled = i < value
        return (
          <button
            key={i}
            type="button"
            disabled={locked || !onChange}
            onClick={() => onChange && onChange(i + 1 === value ? i : i + 1)}
            className={[
              sz, 'rounded-full border transition-colors',
              filled
                ? 'bg-mage-gold border-mage-gold'
                : 'bg-transparent border-mage-stone',
              !locked && onChange ? 'cursor-pointer hover:border-mage-gold' : 'cursor-default',
            ].join(' ')}
            aria-label={`Set to ${i + 1}`}
          />
        )
      })}
    </div>
  )
}
