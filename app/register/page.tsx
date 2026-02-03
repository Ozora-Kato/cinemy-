'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header, BottomNav, SearchIcon, EmotionTag, ArrowLeftIcon, XIcon } from '../components'

const emotionTags = ['沈黙', '衝撃', '涙腺', '笑い', '恐怖', '癒し', '余韻', '美しい', '考えさせられる']

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A0A0C] via-[#12121A] to-[#0D0D12] font-sans text-white">
      {/* PC Header */}
      <div className="hidden md:block">
        <Header activePage="register" />
      </div>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 h-[56px] bg-white/[0.04] backdrop-blur-xl border-b border-white/[0.06]">
        <div className="h-full px-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeftIcon className="text-[#E8E8EC]" />
            <span className="text-[#E8E8EC] text-base">記録する</span>
          </Link>
          <Link href="/">
            <XIcon className="text-[#6B6B7B]" />
          </Link>
        </div>
      </header>

      <div className="pt-[56px] md:pt-[72px] px-5 md:px-[80px] py-6 md:py-[60px] pb-24 md:pb-[60px]">
        <div className="max-w-[1440px] mx-auto md:flex md:gap-[60px]">
          {/* Form Area */}
          <div className="w-full md:w-[560px] space-y-6 md:space-y-10">
            {/* Title - PC only */}
            <div className="hidden md:block space-y-3">
              <h1 className="text-[32px] font-extralight tracking-wide">映画を記録する</h1>
              <p className="text-[#6B6B7B] text-sm">観た映画の記録を残しましょう</p>
            </div>

            {/* Search */}
            <div className="space-y-3">
              <label className="text-[#A5A5B5] text-xs md:text-[13px] font-medium tracking-wide">映画を検索</label>
              <div className="flex items-center gap-2.5 md:gap-3 px-3.5 md:px-4 h-12 bg-white/[0.04] border border-white/[0.08] rounded-lg">
                <SearchIcon className="text-[#6B6B7B]" />
                <input
                  type="text"
                  placeholder="タイトル、監督で検索..."
                  className="flex-1 bg-transparent text-[13px] md:text-sm text-white placeholder-[#4B4B5B] outline-none"
                />
              </div>
            </div>

            {/* Selected Movie */}
            <div className="flex gap-4 md:gap-5 p-4 md:p-5 bg-white/[0.03] border border-white/[0.08] rounded-xl">
              <div className="relative w-[60px] md:w-[80px] h-[90px] md:h-[120px] rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1748737349845-ad06f733c798?w=200&h=300&fit=crop"
                  alt="Selected movie"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="flex flex-col justify-center gap-1.5 md:gap-2">
                <p className="text-[#E8E8EC] text-sm md:text-base">Blade Runner 2049</p>
                <p className="text-[#6B6B7B] text-[11px] md:text-[13px]">2017 · Denis Villeneuve</p>
                <p className="text-[#6B6B7B] text-[11px] md:text-xs">SF / ドラマ</p>
              </div>
            </div>

            {/* Date */}
            <div className="space-y-3">
              <label className="text-[#A5A5B5] text-xs md:text-[13px] font-medium tracking-wide">鑑賞日</label>
              <div className="flex items-center justify-between px-3.5 md:px-4 h-12 bg-white/[0.04] border border-white/[0.08] rounded-lg">
                <span className="text-sm text-white">2024年12月15日</span>
                <span className="text-[#6B6B7B]">📅</span>
              </div>
            </div>

            {/* Emotion Tags */}
            <div className="space-y-3">
              <label className="text-[#A5A5B5] text-xs md:text-[13px] font-medium tracking-wide">
                感情タグ<span className="hidden md:inline">（複数選択可）</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {emotionTags.slice(0, 8).map((tag, index) => (
                  <EmotionTag key={tag} label={tag} active={index < 2} />
                ))}
                <span className="hidden md:inline">
                  <EmotionTag label={emotionTags[8]} />
                </span>
              </div>
            </div>

            {/* Note */}
            <div className="space-y-3">
              <label className="text-[#A5A5B5] text-xs md:text-[13px] font-medium tracking-wide">メモ（任意）</label>
              <textarea
                placeholder="この映画について感じたことを自由に..."
                className="w-full h-24 md:h-32 px-3.5 md:px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-[13px] md:text-sm text-white placeholder-[#4B4B5B] outline-none resize-none"
              />
            </div>

            {/* Submit Button */}
            <button className="w-full py-4 bg-white/[0.1] border border-white/15 rounded-lg text-white text-sm font-medium hover:bg-white/[0.15] transition-colors">
              記録を保存する
            </button>
          </div>

          {/* Preview Area - PC only */}
          <div className="hidden md:flex flex-1 items-start justify-center pt-20">
            <div className="relative w-[300px] h-[450px] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1748737349845-ad06f733c798?w=600&h=900&fit=crop"
                alt="Preview"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white text-lg font-light">Blade Runner 2049</p>
                <p className="text-white/60 text-sm">2017</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav activePage="register" />
    </main>
  )
}
