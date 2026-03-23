import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SuggestionCardProps {
  text: string
  icon: ReactNode
  iconColor: string
  onClick: () => void
}

export function SuggestionCard({ text, icon, iconColor, onClick }: SuggestionCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative flex h-[213px] w-[270px] flex-col justify-between rounded-xl border border-border bg-muted/50 p-3 text-left transition-all hover:border-muted-foreground/30 hover:shadow-md dark:bg-[#1e1e1e] dark:border-[#333]"
    >
      <p className="text-[20px] leading-relaxed text-foreground/90 line-clamp-3">
        {text}
      </p>
      <div
        className={cn(
          'absolute bottom-3 right-3 flex size-7 items-center justify-center rounded-lg',
          iconColor
        )}
      >
        {icon}
      </div>
    </button>
  )
}
