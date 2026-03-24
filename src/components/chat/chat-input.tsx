import { useState, useRef, type KeyboardEvent } from 'react'
import { Mic, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChatInputProps {
  onSendMessage: (message: string) => void
  disabled?: boolean
  placeholder?: string
}

export function ChatInput({
  onSendMessage,
  disabled = false,
  placeholder = 'Ask anything from here',
}: ChatInputProps) {
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = () => {
    const trimmedMessage = message.trim()
    if (!trimmedMessage || disabled) return

    onSendMessage(trimmedMessage)
    setMessage('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const canSend = message.trim().length > 0 && !disabled

  return (
    <div className="px-3 sm:px-6 pb-4 sm:pb-6 pt-2">
      <div className="flex items-center gap-2 sm:gap-3 rounded-full bg-background dark:bg-[#1e1e1e] border border-border px-3 sm:px-5 py-2.5 sm:py-3.5 shadow-sm">
        <button
          type="button"
          className="flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0"
          aria-label="Voice input"
        >
          <Mic className="size-4 sm:size-5" />
        </button>

        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Message input"
        />

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSend}
          className={cn(
            'flex size-8 sm:size-9 items-center justify-center rounded-full transition-all shrink-0',
            canSend
              ? 'bg-[#3b82f6] text-white hover:bg-[#3b82f6]/90'
              : 'bg-muted text-muted-foreground'
          )}
          aria-label="Send message"
        >
          <Send className="size-3.5 sm:size-4" />
        </button>
      </div>
    </div>
  )
}
