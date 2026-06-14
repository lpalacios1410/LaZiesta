import { cn } from '../../utils/formatters'

interface PaginationProps {
  currentPage: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, total, pageSize, onPageChange }: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize)
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            'w-9 h-9 rounded-lg text-sm font-medium transition-all cursor-pointer',
            currentPage === page
              ? 'bg-primary text-white shadow-sm'
              : 'bg-white border border-border text-text hover:border-accent hover:text-primary'
          )}
        >
          {page}
        </button>
      ))}
    </div>
  )
}
