import { X, Sun, Moon, Monitor } from 'lucide-react'
import { cn } from '@/lib/utils'

type ThemeMode = 'light' | 'dark' | 'system'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  theme: ThemeMode
  onThemeChange: (theme: ThemeMode) => void
}

export function SettingsModal({ isOpen, onClose, theme, onThemeChange }: SettingsModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-md mx-3 sm:mx-4 overflow-hidden border border-border">
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-border">
          <h2 className="text-base sm:text-lg font-semibold">Settings</h2>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close settings"
          >
            <X className="size-4 sm:size-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-5 sm:space-y-6">
          <div className="space-y-3">
            <label className="text-xs sm:text-sm font-medium text-foreground">Appearance</label>
            <p className="text-[10px] sm:text-xs text-muted-foreground">Choose your preferred theme</p>
            
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2">
              <button
                onClick={() => onThemeChange('light')}
                className={cn(
                  'flex flex-col items-center gap-1.5 sm:gap-2 p-2.5 sm:p-4 rounded-xl border-2 transition-all',
                  theme === 'light'
                    ? 'border-[#3b82f6] bg-[#3b82f6]/10'
                    : 'border-border hover:border-muted-foreground/50'
                )}
              >
                <div className={cn(
                  'p-2 sm:p-3 rounded-lg',
                  theme === 'light' ? 'bg-[#3b82f6] text-white' : 'bg-muted text-muted-foreground'
                )}>
                  <Sun className="size-4 sm:size-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-medium">Light</span>
              </button>

              <button
                onClick={() => onThemeChange('dark')}
                className={cn(
                  'flex flex-col items-center gap-1.5 sm:gap-2 p-2.5 sm:p-4 rounded-xl border-2 transition-all',
                  theme === 'dark'
                    ? 'border-[#3b82f6] bg-[#3b82f6]/10'
                    : 'border-border hover:border-muted-foreground/50'
                )}
              >
                <div className={cn(
                  'p-2 sm:p-3 rounded-lg',
                  theme === 'dark' ? 'bg-[#3b82f6] text-white' : 'bg-muted text-muted-foreground'
                )}>
                  <Moon className="size-4 sm:size-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-medium">Dark</span>
              </button>

              <button
                onClick={() => onThemeChange('system')}
                className={cn(
                  'flex flex-col items-center gap-1.5 sm:gap-2 p-2.5 sm:p-4 rounded-xl border-2 transition-all',
                  theme === 'system'
                    ? 'border-[#3b82f6] bg-[#3b82f6]/10'
                    : 'border-border hover:border-muted-foreground/50'
                )}
              >
                <div className={cn(
                  'p-2 sm:p-3 rounded-lg',
                  theme === 'system' ? 'bg-[#3b82f6] text-white' : 'bg-muted text-muted-foreground'
                )}>
                  <Monitor className="size-4 sm:size-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-medium">System</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
