interface ProductCountProps {
  current: number
  total: number
}

export function ProductCount({ current, total }: ProductCountProps) {
  return (
    <p className="text-xs text-text-light tracking-wider">
      MOSTRANDO <span className="font-semibold text-primary">{current}</span> DE{' '}
      <span className="font-semibold text-primary">{total}</span>
    </p>
  )
}
