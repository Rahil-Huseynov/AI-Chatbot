import { useState, useRef, useEffect, useCallback } from 'react'
import { ChatSidebar } from './chat-sidebar'
import { ChatMessage, type Message } from './chat-message'
import { ChatInput } from './chat-input'
import { SuggestionCard } from './suggestion-card'
import { SettingsModal } from './settings-modal'
import { HistoryPanel, type ChatHistory } from './history-panel'
import { ImageIcon, Lightbulb, Eye, Menu, X } from 'lucide-react'

type ThemeMode = 'light' | 'dark' | 'system'

const UIUX_RESPONSE = `UI/UX stands for **User Interface (UI)** and **User Experience (UX)**, two essential aspects of designing digital products such as websites, apps, and software.

• **UI (User Interface)** design is about crafting the visual elements of a digital product, such as buttons, icons, typography, colours, and layout. The goal of UI is to create an appealing, cohesive look and feel that makes it easy for users to navigate and interact with the product.

• **UX (User Experience)** design focuses on the overall experience a user has when interacting with a product. It involves researching user needs and behaviours to ensure the product is intuitive, accessible, and enjoyable to use. UX design considers the flow, structure, and functionality of the product to create a smooth and satisfying user journey

Together, UI/UX design ensures a product is not only visually attractive but also functional and user-friendly, leading to an engaging and effective experience for users.`

const BOT_RESPONSES = [
  UIUX_RESPONSE,
  "That's a great question! Let me think about that for a moment and provide you with a comprehensive answer.",
  "I understand what you're asking. Here's my perspective on that topic with some helpful insights.",
  "Thanks for sharing! I find that really interesting. Let me elaborate on this topic for you.",
  "I'd be happy to help you with that. Let me provide some detailed insights based on your question.",
]

const SUGGESTIONS = [
  {
    text: 'Create an image for my presentation',
    icon: <ImageIcon color='#3b82f6' className="size-4 text-white" />,
    iconColor: 'border-[#1E1E1E] bg-[#1E1E1E] h-[50px] w-[50px]',
  },
  {
    text: "What to do with kids' art",
    icon: <Lightbulb color='#f59e0b' className="size-4 text-white" />,
    iconColor: 'border-[#1E1E1E] bg-[#1E1E1E] h-[50px] w-[50px]',
  },
  {
    text: 'Find the decade that a photo is from',
    icon: <Eye color='#10b981' className="size-4 text-white" />,
    iconColor: 'border-[#1E1E1E] bg-[#1E1E1E] h-[50px] w-[50px] ',
  },
]

export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [activePage, setActivePage] = useState<'home' | 'history' | 'settings'>('home')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>([
    {
      id: '1',
      title: 'What is UI/UX Design?',
      preview: 'UI/UX stands for User Interface and User Experience...',
      timestamp: new Date(Date.now() - 86400000),
    },
    {
      id: '2',
      title: 'Help with presentation',
      preview: 'Create an image for my presentation...',
      timestamp: new Date(Date.now() - 172800000),
    },
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  useEffect(() => {
    const applyTheme = (mode: ThemeMode) => {
      if (mode === 'system') {
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        document.documentElement.classList.toggle('dark', systemDark)
      } else {
        document.documentElement.classList.toggle('dark', mode === 'dark')
      }
    }
    applyTheme(theme)

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => applyTheme('system')
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
  }, [theme])

  const handleSendMessage = useCallback((content: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content,
      role: 'user',
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setIsTyping(true)

    const responseDelay = 1000 + Math.random() * 1500
    setTimeout(() => {
      const isUIUXQuestion = content.toLowerCase().includes('uiux') || content.toLowerCase().includes('ui/ux') || content.toLowerCase().includes('what is ui')
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        content: isUIUXQuestion ? UIUX_RESPONSE : BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)],
        role: 'assistant',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)

      setChatHistory((prev) => [
        {
          id: `chat-${Date.now()}`,
          title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
          preview: botResponse.content.slice(0, 50) + '...',
          timestamp: new Date(),
        },
        ...prev,
      ])
    }, responseDelay)
  }, [])

  const handleNewChat = useCallback(() => {
    setMessages([])
    setActivePage('home')
  }, [])

  const handleNavigate = useCallback((page: 'home' | 'history' | 'settings') => {
    if (page === 'settings') {
      setIsSettingsOpen(true)
    } else {
      setActivePage(page)
    }
  }, [])

  const handleSelectChat = useCallback((id: string) => {
    const chat = chatHistory.find((c) => c.id === id)
    if (chat) {
      setMessages([
        { id: 'user-1', content: chat.title, role: 'user', timestamp: chat.timestamp },
        { id: 'bot-1', content: UIUX_RESPONSE, role: 'assistant', timestamp: chat.timestamp },
      ])
      setActivePage('home')
    }
  }, [chatHistory])

  const handleDeleteChat = useCallback((id: string) => {
    setChatHistory((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const handleRefreshMessage = useCallback(() => {
    if (messages.length > 0) {
      const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')
      if (lastUserMessage) {
        setMessages((prev) => prev.slice(0, -1))
        setIsTyping(true)
        
        setTimeout(() => {
          const botResponse: Message = {
            id: `bot-${Date.now()}`,
            content: BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)],
            role: 'assistant',
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, botResponse])
          setIsTyping(false)
        }, 1500)
      }
    }
  }, [messages])

return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#0a0a0a] gap-0 md:gap-4 p-0 md:p-4">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-3 left-3 z-50 flex md:hidden size-10 items-center justify-center rounded-full bg-[#1e1e1e] text-white shadow-lg"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Hidden on mobile, shown when menu is open */}
      <div className={`
        fixed md:relative z-40 h-full
        transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <ChatSidebar
          activePage={activePage}
          onNavigate={(page) => {
            handleNavigate(page)
            setIsMobileMenuOpen(false)
          }}
          onNewChat={() => {
            handleNewChat()
            setIsMobileMenuOpen(false)
          }}
        />
      </div>

      <main className="flex flex-1 flex-col overflow-hidden rounded-none md:rounded-l-3xl bg-[#F3F3F3] dark:bg-[#141414] shadow-xl ml-0">
        {activePage === 'history' ? (
          <HistoryPanel
            history={chatHistory}
            onSelectChat={handleSelectChat}
            onDeleteChat={handleDeleteChat}
          />
        ) : (
          <>
            <div className="flex-1 overflow-hidden">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8 pt-16 md:pt-8 overflow-auto">
                  <div className="mb-4 md:mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold">
                      <span className="gradient-text text-[24px] sm:text-[32px] md:text-[48px] bg-gradient-to-r from-[#e74c3c] to-[#c0392b] bg-clip-text text-transparent">
                        Hi Milano Cherry
                      </span>
                    </h1>
                    <p className="mt-1 md:mt-2 text-[18px] sm:text-[24px] md:text-[40px] text-muted-foreground leading-tight">
                      How can i help you today
                    </p>
                  </div>

                  <div className="flex flex-col lg:flex-row flex-1 items-center gap-4 md:gap-6 lg:gap-[24px] lg:-mt-[40px]">
                    <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 md:gap-4 lg:gap-[24px] w-full lg:w-auto">
                      {SUGGESTIONS.map((suggestion, index) => (
                        <SuggestionCard
                          key={index}
                          text={suggestion.text}
                          icon={suggestion.icon}
                          iconColor={suggestion.iconColor}
                          onClick={() => handleSendMessage(suggestion.text)}
                        />
                      ))}
                    </div>

                    <div className="hidden sm:block lg:ml-auto xl:-mt-10">
                      <img src='/robot.png' className="w-[180px] h-[213px] md:w-[280px] md:h-[331px] lg:w-[383px] lg:h-[453px] object-contain" alt="Robot mascot" />
                    </div>
                  </div>
                </div>
              ) : (
                <div ref={scrollRef} className="h-full overflow-auto px-3 sm:px-6 md:px-8 py-4 md:py-8 pt-16 md:pt-8">
                  <div className="mx-auto w-full max-w-4xl">
                    {messages.map((message) => (
                      <ChatMessage 
                        key={message.id} 
                        message={message}
                        onRefresh={message.role === 'assistant' ? handleRefreshMessage : undefined}
                      />
                    ))}
                    {isTyping && (
                      <ChatMessage
                        message={{
                          id: 'typing',
                          content: '',
                          role: 'assistant',
                          timestamp: new Date(),
                        }}
                        isTyping
                      />
                    )}
                  </div>
                </div>
              )}
            </div>

            <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
          </>
        )}
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onThemeChange={setTheme}
      />
    </div>
  )
}
