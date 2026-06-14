import { Button } from './Button'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({
  title = 'No encontramos productos',
  description = 'Intenta ajustando los filtros para ver más resultados.',
  actionLabel = 'Limpiar filtros',
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-5xl mb-4">🔍</div>
      <h3 className="font-heading text-xl text-primary mb-2">{title}</h3>
      <p className="text-text-light text-sm max-w-xs mb-6">{description}</p>
      {onAction && <Button onClick={onAction} variant="outline" size="md">{actionLabel}</Button>}
    </div>
  )
}
