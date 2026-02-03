'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { Header, BottomNav, MovieCard, SparklesIcon } from './components'

const FloatingPosters = dynamic(() => import('./FloatingPosters'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
    </div>
  ),
})

const recentMovies = [
  'https://images.unsplash.com/photo-1621281913335-d7eab53b3e26?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1708600140738-cc754b351c9c?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1641078609661-413db0e3ad98?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1758232589439-f5ec09dc92c2?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1611656976619-402355ecd2a4?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1656985611572-24dac345e8ca?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1715607348801-4df63f016441?w=400&h=600&fit=crop',
]

const currentMoodMovies = [
  'https://images.unsplash.com/photo-1643159099326-3b9ccbced346?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1765833231269-2667db8c9a07?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1571850447508-b0e0de962e87?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1759464999169-728ec2ca387c?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1767739151091-7f7d27cfb9d6?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1766939366485-a5a108ffb917?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1765388259651-4d146cfbeddc?w=400&h=600&fit=crop',
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A0A0C] via-[#12121A] to-[#0D0D12] font-sans text-white overflow-x-clip">
      <Header activePage="home" />

      {/* Hero Section */}
      <section className="relative pt-[56px] md:pt-[72px] md:min-h-screen overflow-visible">
        {/* Mobile 3D Posters */}
        <div className="md:hidden relative w-full h-[280px] overflow-visible">
          <FloatingPosters isMobile={true} />
        </div>

        <div className="max-w-[1440px] mx-auto px-5 md:px-[60px] md:h-[calc(100vh-72px)] flex flex-col md:flex-row overflow-visible">
          {/* Left Content */}
          <div className="w-full md:w-[500px] flex flex-col md:justify-center gap-4 md:gap-8 py-4 md:py-0">
            <p className="hidden md:block text-[#505068] text-[10px] font-medium tracking-[4px]">
              PERSONAL CINEMA ARCHIVE
            </p>
            <h1 className="text-[28px] md:text-[56px] font-extralight leading-[1.3] md:leading-[1.3] tracking-wide">
              映画と、<br />
              自分を記録する。
            </h1>
            <p className="text-[#6B6B7B] md:text-[#606078] text-[13px] md:text-sm font-light leading-[1.6] md:leading-[1.8] tracking-wide max-w-[400px]">
              感情や記憶とともに映画を保存する、<br />
              個人用シネマアーカイブ
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 md:gap-3 h-11 md:h-auto px-6 md:px-8 py-0 md:py-4 rounded-full md:rounded-lg bg-white/[0.06] md:bg-white/[0.04] border border-white/[0.12] md:border-white/[0.08] backdrop-blur-md hover:bg-white/[0.08] transition-all w-fit"
            >
              <SparklesIcon className="text-white/60 md:block" />
              <span className="text-white md:text-[#E8E8F0] text-[13px] font-medium md:font-normal tracking-wider">記録をはじめる</span>
            </Link>
          </div>

          {/* Right Content - 3D Floating Posters (PC only) */}
          <div className="hidden md:block flex-1 relative overflow-visible">
            <FloatingPosters isMobile={false} />
          </div>
        </div>
      </section>

      {/* Movie Lists Section */}
      <section className="py-6 md:py-[60px] px-5 md:px-[60px] pb-24 md:pb-[60px]">
        <div className="max-w-[1440px] mx-auto space-y-6 md:space-y-12">
          {/* Recent Movies */}
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-[#E8E8EC] text-sm md:text-lg tracking-wider">最近、心に残った映画</h2>
              <Link href="/library" className="text-[#6B6B7B] text-xs md:text-[13px] tracking-wide hover:text-white/70 transition-colors">
                すべて見る →
              </Link>
            </div>
            <div className="flex gap-3 md:gap-5 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
              {recentMovies.map((image, index) => (
                <MovieCard key={index} image={image} size="small" />
              ))}
            </div>
          </div>

          {/* Current Mood Movies */}
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-[#E8E8EC] text-sm md:text-lg tracking-wider">今の自分を表す映画</h2>
              <Link href="/library" className="text-[#6B6B7B] text-xs md:text-[13px] tracking-wide hover:text-white/70 transition-colors">
                すべて見る →
              </Link>
            </div>
            <div className="flex gap-3 md:gap-5 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
              {currentMoodMovies.map((image, index) => (
                <MovieCard key={index} image={image} size="small" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <BottomNav activePage="home" />
    </main>
  )
}
