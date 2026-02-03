'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header, BottomNav, EmotionTag, SearchIcon } from '../components'

const filters = ['すべて', '最近', 'お気に入り']
const emotionTags = ['沈黙', '衝撃', '涙腺', '笑い', '恐怖', '癒し', '余韻']

const movies = [
  { image: 'https://images.unsplash.com/photo-1727534949371-1312dd239ea1?w=400&h=600&fit=crop', title: 'Blade Runner' },
  { image: 'https://images.unsplash.com/photo-1640095889747-2090ee12fa7d?w=400&h=600&fit=crop', title: 'Interstellar' },
  { image: 'https://images.unsplash.com/photo-1621281913335-d7eab53b3e26?w=400&h=600&fit=crop', title: 'The Matrix' },
  { image: 'https://images.unsplash.com/photo-1708600140738-cc754b351c9c?w=400&h=600&fit=crop', title: 'Inception' },
  { image: 'https://images.unsplash.com/photo-1641078609661-413db0e3ad98?w=400&h=600&fit=crop', title: 'Arrival' },
  { image: 'https://images.unsplash.com/photo-1758232589439-f5ec09dc92c2?w=400&h=600&fit=crop', title: 'Dune' },
  { image: 'https://images.unsplash.com/photo-1611656976619-402355ecd2a4?w=400&h=600&fit=crop', title: 'Ex Machina' },
  { image: 'https://images.unsplash.com/photo-1656985611572-24dac345e8ca?w=400&h=600&fit=crop', title: 'Her' },
]

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A0A0C] via-[#12121A] to-[#0D0D12] font-sans text-white">
      <Header activePage="library" />

      <div className="pt-[56px] md:pt-[72px] pb-20 md:pb-0 md:flex">
        {/* Sidebar - PC only */}
        <aside className="hidden md:block w-[240px] min-h-[calc(100vh-72px)] bg-white/[0.02] border-r border-white/[0.06] backdrop-blur-xl">
          <div className="p-6 space-y-8">
            <h2 className="text-[#E8E8EC] text-xl font-light tracking-wide">ライブラリ</h2>

            {/* Filters */}
            <div className="space-y-4">
              <p className="text-[#6B6B7B] text-xs font-medium tracking-wider">フィルター</p>
              <div className="space-y-2">
                {['すべての映画', '最近追加した映画', 'お気に入り'].map((filter, index) => (
                  <button
                    key={filter}
                    className={`w-full text-left px-3 py-2 rounded-md text-[13px] transition-colors ${
                      index === 0
                        ? 'bg-white/[0.06] border border-white/10 text-[#E8E8EC]'
                        : 'bg-white/[0.02] border border-white/[0.04] text-[#6B6B7B] hover:bg-white/[0.04]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Emotion Tags */}
            <div className="space-y-4">
              <p className="text-[#6B6B7B] text-xs font-medium tracking-wider">感情タグ</p>
              <div className="flex flex-wrap gap-2">
                {emotionTags.map((tag) => (
                  <EmotionTag key={tag} label={tag} />
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Mobile Header */}
          <div className="md:hidden px-5 py-4 space-y-4">
            <h1 className="text-[24px] font-light tracking-wide">ライブラリ</h1>
            <div className="flex items-center gap-2.5 px-3.5 h-11 bg-white/[0.04] border border-white/[0.08] rounded-lg">
              <SearchIcon className="text-[#6B6B7B]" />
              <input
                type="text"
                placeholder="映画を検索..."
                className="flex-1 bg-transparent text-[13px] text-white placeholder-[#4B4B5B] outline-none"
              />
            </div>
          </div>

          {/* Mobile Filters */}
          <div className="md:hidden flex gap-2 px-5 py-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={`px-3.5 py-2 rounded-full text-xs whitespace-nowrap transition-colors ${
                  index === 0
                    ? 'bg-white/[0.08] border border-white/[0.15] text-white'
                    : 'bg-white/[0.03] border border-white/[0.08] text-[#8B8B9B]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Movie Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6 px-5 md:p-8 py-4">
            {movies.map((movie, index) => (
              <Link
                key={index}
                href="/detail"
                className="group cursor-pointer space-y-1.5 md:space-y-2"
              >
                <div className="relative aspect-[2/3] rounded-md overflow-hidden transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={movie.image}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 border border-white/10 rounded-md" />
                </div>
                <p className="text-[#E8E8EC] text-[11px] md:text-sm truncate">{movie.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <BottomNav activePage="library" />
    </main>
  )
}
