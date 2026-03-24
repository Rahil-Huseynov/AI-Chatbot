import { RefreshCw, ThumbsUp, ThumbsDown, Volume2, Clipboard, SquarePen } from 'lucide-react'

export interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
  isTyping?: boolean
  onRefresh?: () => void
}

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M16 4L18.5 9.5L24 12L18.5 14.5L16 20L13.5 14.5L8 12L13.5 9.5L16 4Z"
        className="fill-[#e74c3c]"
      />
      <path
        d="M8 16L10 20L14 22L10 24L8 28L6 24L2 22L6 20L8 16Z"
        className="fill-[#e74c3c]/70"
      />
      <path
        d="M24 16L26 20L30 22L26 24L24 28L22 24L18 22L22 20L24 16Z"
        className="fill-[#e74c3c]/70"
      />
    </svg>
  )
}

function formatContent(content: string) {
  const parts = content.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

export function ChatMessage({ message, isTyping, onRefresh }: ChatMessageProps) {
  const isUser = message.role === 'user'

if (isUser) {
    return (
      <div className="flex justify-end mb-4">
        <div className="flex items-start gap-2 max-w-[90%] sm:max-w-[80%]">
          <button className="hidden sm:flex mt-2 p-1.5 border border-[#FFFFFF]/2 p-2 rounded-md hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
            <SquarePen className="size-4" />
          </button>

          <div className="flex items-center gap-2 bg-[#1E1E1E] border border-[#FFFFFF]/2 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl rounded-tr-md">
            <div className="flex size-6 sm:size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-orange-400 to-red-500">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="sm:w-4 sm:h-4">
                <circle cx="12" cy="8" r="4" fill="white" />
                <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm">{message.content}</p>
          </div>
        </div>
      </div>
    )
  }

return (
    <div className="flex flex-col sm:flex-row mb-6 gap-2 sm:gap-3">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 flex-1">
        <div className="flex-1 w-full sm:max-w-2xl border border-[#FFFFFF]/2 rounded-2xl bg-[#F3F3F3] p-3 sm:p-4 text-left dark:bg-[#1e1e1e]">
          {isTyping ? (
            <div className="flex items-center gap-1 py-2">
              <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
              <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
              <span className="size-2 animate-bounce rounded-full bg-muted-foreground" />
            </div>
          ) : (
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2">
                <LogoIcon className="w-[28px] h-[28px] sm:w-[40px] sm:h-[40px]" />
                <span className="font-medium text-xs sm:text-sm">What is UI/UX Design?</span>
              </div>

              <div className="w-full h-px bg-[#FFFFFF]/40"></div>

              <div className="text-xs sm:text-sm leading-relaxed space-y-2 sm:space-y-3 text-foreground/90">
                {message.content.split('\n\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('• ')) {
                    return (
                      <div key={idx} className="flex gap-2 pl-1">
                        <span className="text-muted-foreground">✓</span>
                        <p>{formatContent(paragraph.slice(2))}</p>
                      </div>
                    )
                  }
                  return <p key={idx}>{formatContent(paragraph)}</p>
                })}
              </div>
            </div>
          )}
        </div>

        {!isTyping && (
          <div className="flex flex-row sm:flex-col gap-1 sm:gap-2 shrink-0 border border-[#FFFFFF]/2 rounded-xl sm:rounded-2xl bg-[#F3F3F3] p-2 sm:p-4 text-left dark:bg-[#1e1e1e]">
            <button
              onClick={onRefresh}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Refresh response"
            >
              <RefreshCw className="size-3.5 sm:size-4" />
            </button>
            <button className="p-1.5 sm:p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" aria-label="Like">
              <ThumbsUp className="size-3.5 sm:size-4" />
            </button>
            <button className="p-1.5 sm:p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" aria-label="Dislike">
              <ThumbsDown className="size-3.5 sm:size-4" />
            </button>
            <button className="p-1.5 sm:p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" aria-label="Copy">
              <Clipboard className="size-3.5 sm:size-4" />
            </button>
            <button className="p-1.5 sm:p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" aria-label="Read aloud">
              <Volume2 className="size-3.5 sm:size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
