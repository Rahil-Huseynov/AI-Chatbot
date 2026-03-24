import { MessageSquare, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ChatHistory {
  id: string
  title: string
  preview: string
  timestamp: Date
}

interface HistoryPanelProps {
  history: ChatHistory[]
  onSelectChat: (id: string) => void
  onDeleteChat: (id: string) => void
  selectedId?: string
}

export function HistoryPanel({ history, onSelectChat, onDeleteChat, selectedId }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-4 sm:px-8 pt-14 md:pt-0">
        <div className="p-4 rounded-full bg-muted mb-4">
          <MessageSquare className="size-6 sm:size-8 text-muted-foreground" />
        </div>
        <h3 className="font-medium text-foreground mb-2 text-sm sm:text-base">No chat history</h3>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Start a new conversation and it will appear here
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 sm:px-6 py-4 border-b border-border pt-16 md:pt-4">
        <h2 className="text-base sm:text-lg font-semibold">Chat History</h2>
        <p className="text-xs text-muted-foreground mt-1">{history.length} conversations</p>
      </div>
      
      <div className="flex-1 overflow-auto">
        <div className="p-2 sm:p-3 space-y-2">
          {history.map((chat) => (
            <div
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={cn(
                'group flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl cursor-pointer transition-colors',
                selectedId === chat.id
                  ? 'bg-[#3b82f6]/10 border border-[#3b82f6]/30'
                  : 'hover:bg-muted border border-transparent'
              )}
            >
              <div className="p-1.5 sm:p-2 rounded-lg bg-muted shrink-0">
                <MessageSquare className="size-3.5 sm:size-4 text-muted-foreground" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-xs sm:text-sm truncate">{chat.title}</h4>
                <p className="text-[10px] sm:text-xs text-muted-foreground truncate mt-0.5">{chat.preview}</p>
                <span className="text-[9px] sm:text-[10px] text-muted-foreground">
                  {chat.timestamp.toLocaleDateString()}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteChat(chat.id)
                }}
                className="p-1.5 rounded-md opacity-100 sm:opacity-0 group-hover:opacity-100 hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                aria-label="Delete chat"
              >
                <Trash2 className="size-3.5 sm:size-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
