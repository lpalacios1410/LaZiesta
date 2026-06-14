import { cn } from '../../utils/formatters'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-border/60', className)}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-xl bg-white border border-border overflow-hidden">
      <Skeleton className="aspect-[3/4] rounded-none" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex gap-1.5 pt-1">
          <Skeleton className="h-6 w-8 rounded" />
          <Skeleton className="h-6 w-8 rounded" />
        </div>
      </div>
    </div>
  )
}
