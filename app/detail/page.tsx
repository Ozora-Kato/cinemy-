'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header, BottomNav, EmotionTag, HeartIcon, ArrowLeftIcon } from '../components'

export default function DetailPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A0A0C] via-[#12121A] to-[#0D0D12] font-sans text-white">
      {/* PC Header */}
      <div className="hidden md:block">
        <Header activePage="library" />
      </div>

      {/* Hero Section */}
      <section className="relative md:pt-[72px]">
        <div className="relative h-[320px] md:h-[500px]">
          {/* Background */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1663511172777-827f14abe4a2?w=800&h=600&fit=crop"
              alt="Background"
              fill
              className="object-cover md:hidden"
              unoptimized
            />
            <div className="hidden md:block absolute inset-0 bg-[#1A1A24]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0C]" />

          {/* Mobile Back Button */}
          <Link
            href="/library"
            className="md:hidden absolute top-11 left-4 z-10 w-10 h-10 rounded-full bg-white/[0.08] border border-white/[0.12] backdrop-blur-md flex items-center justify-center"
          >
            <ArrowLeftIcon className="text-white" />
          </Link>

          {/* Content */}
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-[80px] h-full flex items-end pb-4 md:pb-[60px] gap-4 md:gap-[60px]">
            {/* Poster */}
            <div className="relative w-[140px] md:w-[280px] h-[210px] md:h-[420px] rounded-lg overflow-hidden shadow-2xl flex-shrink-0 -mb-16 md:mb-0">
              <Image
                src="https://images.unsplash.com/photo-1545664743-96e269622e84?w=500&h=750&fit=crop"
                alt="Movie Poster"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 border border-white/10 rounded-lg" />
            </div>

            {/* Movie Info */}
            <div className="flex-1 space-y-2 md:space-y-5 pb-2 md:pb-0">
              <h1 className="text-lg md:text-[48px] font-normal md:font-extralight tracking-wide">Blade Runner 2049</h1>
              <p className="md:hidden text-[#6B6B7B] text-xs">2017 · Denis Villeneuve</p>
              <div className="hidden md:flex items-center gap-6 text-[#8B8B9B] text-sm">
                <span>2017</span>
                <span>Denis Villeneuve</span>
                <span>2h 44m</span>
                <span>SF / ドラマ</span>
              </div>
              <div className="hidden md:flex gap-3">
                <EmotionTag label="余韻" active />
                <EmotionTag label="沈黙" active />
                <EmotionTag label="美しい" active />
              </div>
              <div className="hidden md:flex gap-4 pt-4">
                <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-white hover:bg-white/[0.1] transition-colors">
                  <HeartIcon />
                  <span className="text-[13px]">お気に入り</span>
                </button>
                <Link
                  href="/register"
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/[0.1] border border-white/15 text-white hover:bg-white/[0.15] transition-colors"
                >
                  <span className="text-[13px]">もう一度記録する</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-[80px] pt-20 md:pt-12 pb-8 md:pb-12">
        {/* Mobile Tags */}
        <div className="md:hidden flex gap-2 mb-6">
          <EmotionTag label="余韻" active />
          <EmotionTag label="沈黙" active />
          <EmotionTag label="美しい" active />
        </div>

        <div className="space-y-6 md:grid md:grid-cols-3 md:gap-8 md:space-y-0">
          {/* My Note */}
          <div className="md:col-span-2 space-y-3 md:space-y-4">
            <h3 className="text-[#E8E8EC] text-sm md:text-lg">自分のメモ</h3>
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-4 md:p-6">
              <p className="text-[#8B8B9B] text-[13px] md:text-sm leading-relaxed">
                静謐な映像美と哲学的なテーマが心に深く刺さった。
                人間とは何か、記憶とは何かを問いかける作品。
                <span className="hidden md:inline">
                  オリジナルへのリスペクトを感じながらも、
                  独自の世界観を構築している点が素晴らしい。
                </span>
              </p>
            </div>
          </div>

          {/* Watch Info */}
          <div className="space-y-3 md:space-y-4">
            <h3 className="text-[#E8E8EC] text-sm md:text-lg">鑑賞情報</h3>
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-4 md:p-6 space-y-3 md:space-y-4">
              <div className="flex justify-between md:block">
                <span className="text-[#6B6B7B] text-xs md:mb-1 md:block">鑑賞日</span>
                <span className="text-[#E8E8EC] text-xs md:text-sm">2024年12月15日</span>
              </div>
              <div className="flex justify-between md:block">
                <span className="text-[#6B6B7B] text-xs md:mb-1 md:block">鑑賞場所</span>
                <span className="text-[#E8E8EC] text-xs md:text-sm">自宅</span>
              </div>
              <div className="flex justify-between md:block">
                <span className="text-[#6B6B7B] text-xs md:mb-1 md:block">鑑賞回数</span>
                <span className="text-[#E8E8EC] text-xs md:text-sm">3回目</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden flex gap-3 pt-6 pb-20">
          <button className="flex-1 py-3 bg-white/[0.06] border border-white/10 rounded-lg text-[13px] text-white">
            お気に入り
          </button>
          <Link
            href="/register"
            className="flex-1 py-3 bg-white/[0.1] border border-white/15 rounded-lg text-[13px] text-white text-center"
          >
            再記録する
          </Link>
        </div>
      </section>

      <BottomNav activePage="library" />
    </main>
  )
}
