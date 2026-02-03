import Link from 'next/link'
import Image from 'next/image'

// Icon Components
export function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    </svg>
  )
}

export function FilmIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2"/>
      <path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>
    </svg>
  )
}

export function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2v4"/><path d="M16 2v4"/>
      <rect width="18" height="18" x="3" y="4" rx="2"/>
      <path d="M3 10h18"/>
    </svg>
  )
}

export function PlusCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>
    </svg>
  )
}

export function UserIcon({ className, size = 18 }: { className?: string, size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>
    </svg>
  )
}

export function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
    </svg>
  )
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  )
}

export function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  )
}

export function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  )
}

export function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
  )
}

// Navigation Items
export const navItems = [
  { icon: HomeIcon, label: 'ホーム', href: '/' },
  { icon: FilmIcon, label: 'ライブラリ', href: '/library' },
  { icon: PlusCircleIcon, label: '記録する', href: '/register' },
]

// Responsive Header Component
export function Header({ activePage }: { activePage: 'home' | 'library' | 'register' }) {
  const activeMap = { home: 0, library: 1, register: 2 }
  const activeIndex = activeMap[activePage]

  return (
    <>
      {/* PC Header - hidden on mobile */}
      <header className="hidden md:block fixed top-0 left-0 right-0 z-50 h-[72px] bg-white/[0.03] backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-[1440px] mx-auto h-full px-[60px] flex items-center justify-between">
          <Link href="/" className="text-[#E8E8EC] text-base font-light tracking-[6px]">CINEMY</Link>
          <nav className="flex items-center gap-10">
            {navItems.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-2 transition-colors ${
                  index === activeIndex ? 'text-white' : 'text-[#6B6B7B] hover:text-white/70'
                }`}
              >
                <item.icon className={index === activeIndex ? 'text-white' : 'text-[#6B6B7B]'} />
                <span className="text-[13px] tracking-wider">{item.label}</span>
              </Link>
            ))}
          </nav>
          <button className="w-8 h-8 rounded-full bg-white/[0.07] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.12] transition-colors">
            <UserIcon className="text-white/40" />
          </button>
        </div>
      </header>

      {/* SP Header - visible only on mobile */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 h-[56px] bg-white/[0.04] backdrop-blur-xl border-b border-white/[0.06]">
        <div className="h-full px-5 flex items-center justify-between">
          <Link href="/" className="text-[#E8E8EC] text-sm font-light tracking-[4px]">CINEMY</Link>
          <button className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
            <UserIcon className="text-white/40" size={14} />
          </button>
        </div>
      </header>
    </>
  )
}

// SP Bottom Navigation - visible only on mobile
export function BottomNav({ activePage }: { activePage: 'home' | 'library' | 'register' }) {
  const activeMap = { home: 0, library: 1, register: 2 }
  const activeIndex = activeMap[activePage]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-[64px] bg-[#0A0A0C]/95 backdrop-blur-xl border-t border-white/[0.06]">
      <div className="h-full flex items-center justify-around px-4">
        {navItems.map((item, index) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center gap-1 transition-colors ${
              index === activeIndex ? 'text-white' : 'text-[#6B6B7B]'
            }`}
          >
            <item.icon className={index === activeIndex ? 'text-white' : 'text-[#6B6B7B]'} />
            <span className="text-[10px]">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}

// Responsive Movie Card Component
export function MovieCard({ image, title, size = 'normal' }: { image: string, title?: string, size?: 'normal' | 'small' }) {
  const sizeClasses = size === 'small'
    ? 'w-[100px] h-[150px] md:w-[160px] md:h-[240px]'
    : 'w-[160px] h-[240px]'

  return (
    <Link href="/detail" className={`relative ${sizeClasses} rounded-md overflow-hidden flex-shrink-0 cursor-pointer group transition-transform duration-300 hover:scale-105 hover:-translate-y-2`}>
      <Image
        src={image}
        alt={title || 'Movie poster'}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-110"
        unoptimized
      />
      <div className="absolute inset-0 border border-white/10 rounded-md pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </Link>
  )
}

// Emotion Tag Component
export function EmotionTag({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <span className={`px-3 py-1.5 rounded-full text-[11px] border transition-colors cursor-pointer ${
      active
        ? 'bg-white/10 border-white/20 text-white'
        : 'bg-white/[0.04] border-white/10 text-[#8B8B9B] hover:bg-white/[0.08]'
    }`}>
      {label}
    </span>
  )
}
