import { Home, History, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChatSidebarProps {
  activePage: 'home' | 'history' | 'settings'
  onNavigate: (page: 'home' | 'history' | 'settings') => void
  onNewChat: () => void
}

export function ChatSidebar({
  activePage,
  onNavigate,
  onNewChat,
}: ChatSidebarProps) {
  return (
    <aside className="flex h-full w-16 flex-col items-center py-4 ml-2 md:ml-4 gap-2 border-r bg-[#F3F3F3] dark:bg-[#141414] rounded-3xl md:rounded-full">
      <div className="flex size-12 items-center justify-center">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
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
      </div>

      <button
        onClick={onNewChat}
        className="flex size-10 items-center justify-center rounded-lg bg-[#3b82f6] text-white shadow-lg shadow-blue-500/30 transition-transform hover:scale-105"
        aria-label="New Chat"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>

      <div className="flex-1" />

      <nav className="flex flex-col items-center gap-2">
        <button
          onClick={() => onNavigate('home')}
          className={cn(
            'flex size-10 items-center justify-center rounded-lg transition-colors',
            activePage === 'home'
              ? 'text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
          aria-label="Home"
        >
          <Home className="size-5" />
        </button>

        <button
          onClick={() => onNavigate('history')}
          className={cn(
            'flex size-10 items-center justify-center rounded-lg transition-colors',
            activePage === 'history'
              ? 'text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
          aria-label="History"
        >
          <History className="size-5" />
        </button>

        <button
          onClick={() => onNavigate('settings')}
          className={cn(
            'flex size-10 items-center justify-center rounded-lg transition-colors',
            activePage === 'settings'
              ? 'text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
          aria-label="Settings"
        >
          <Settings className="size-5" />
        </button>
      </nav>

      <div className="flex-1" />

      <div className="flex size-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-orange-400 to-red-500">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="8" r="4" fill="white" />
          <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </aside>
  )
}
