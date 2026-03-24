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
      className={cn(
        "group relative flex h-[100px] sm:h-[140px] md:h-[213px] w-full sm:w-[180px] md:w-[270px] flex-col justify-between overflow-hidden rounded-[14px] md:rounded-[18px] bg-[#1e1e1e] p-3 text-left transition-all hover:shadow-md",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[14px] md:before:rounded-[18px] before:p-px before:content-['']",
        "before:bg-[linear-gradient(135deg,rgba(47,130,239,0.85),rgba(47,130,239,0.18)_45%,rgba(255,59,59,0.7))]",
        "before:[-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)]",
        "before:[-webkit-mask-composite:xor] before:[mask-composite:exclude]",
        "after:pointer-events-none after:absolute after:bottom-0 after:right-0 after:h-[40px] after:w-[40px] sm:after:h-[50px] sm:after:w-[50px] md:after:h-[70px] md:after:w-[70px] after:rounded-tl-[14px] sm:after:rounded-tl-[16px] md:after:rounded-tl-[22px] after:bg-[#141414]",
        "after:shadow-[-1px_-1px_0px_rgba(47,130,239,0.55)]",
      )}
    >
      <p className="relative z-10 max-w-[85%] sm:max-w-[210px] text-[13px] sm:text-[15px] md:text-[20px] leading-snug md:leading-relaxed text-white/85 line-clamp-3">
        {text}
      </p>

      <div
        className={cn(
          'absolute bottom-0 right-0 z-10 flex size-9 sm:size-10 md:size-15 items-center justify-center rounded-[10px] sm:rounded-[12px] md:rounded-[15px]',
          iconColor
        )}
      >
        {icon}
      </div>
    </button>
  )
}
