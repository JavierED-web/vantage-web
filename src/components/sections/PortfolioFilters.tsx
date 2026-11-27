import { filters, projects, type FilterGroup } from '../../data/projects'
import { cn } from '../../lib/utils'

export type FilterId = 'todos' | FilterGroup

interface Props {
  value: FilterId
  onChange: (id: FilterId) => void
}

export function PortfolioFilters({ value, onChange }: Props) {
  return (
    <div role="group" aria-label="Filtrar diseños por sector" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
      {filters.map((f) => {
        const count = f.id === 'todos' ? projects.length : projects.filter((p) => p.group === f.id).length
        const active = value === f.id
        return (
          <button
            key={f.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(f.id)}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300',
              active ? 'bg-white text-ink' : 'glass text-mist hover:text-white',
            )}
          >
            {f.label}
            <span className={cn('rounded-full px-1.5 text-[11px] tabular-nums', active ? 'bg-ink/10' : 'bg-white/10')}>{count}</span>
          </button>
        )
      })}
    </div>
  )
}
