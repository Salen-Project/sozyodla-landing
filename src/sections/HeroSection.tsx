import { useEffect, useRef, useState } from 'react';
import { Zap, TrendingUp, Send, Sparkles, Star, BookOpen } from 'lucide-react';
import gsap from 'gsap';

const floatingWords = [
  { text: 'Serendipity', x: '8%', y: '20%', delay: 0, color: '#8B5CF6' },
  { text: 'Epiphany', x: '85%', y: '25%', delay: 1, color: '#EC4899' },
  { text: 'Resilience', x: '12%', y: '70%', delay: 2, color: '#F472B6' },
  { text: 'Eloquent', x: '88%', y: '65%', delay: 0.5, color: '#A78BFA' },
  { text: 'Paradigm', x: '5%', y: '45%', delay: 1.5, color: '#C084FC' },
  { text: 'Nostalgia', x: '92%', y: '45%', delay: 2.5, color: '#F9A8D4' },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const demoCardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1 }
      )
        .fromTo(
          subheadlineRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          buttonsRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          demoCardRef.current,
          { opacity: 0, y: 50, rotateY: -30 },
          { opacity: 1, y: 0, rotateY: 0, duration: 0.8, ease: 'back.out(1.5)' },
          '-=0.3'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center bg-soz-dark overflow-hidden pt-20 pb-10"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-30 blur-[150px] animate-pulse-glow"
          style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 60%)' }} 
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px] animate-float-reverse"
          style={{ background: 'radial-gradient(circle, rgba(236, 72, 153, 0.35) 0%, transparent 60%)' }} 
        />
      </div>

      {/* Floating words */}
      {floatingWords.map((word) => (
        <div
          key={word.text}
          className="floating-word hidden lg:block"
          style={{
            left: word.x,
            top: word.y,
            animationDelay: `${word.delay}s`,
            borderColor: `${word.color}40`,
            color: word.color,
          }}
        >
          {word.text}
        </div>
      ))}

      {/* Sparkle decorations */}
      <Sparkles className="absolute top-32 left-[15%] w-6 h-6 text-yellow-400 animate-sparkle hidden lg:block" style={{ animationDelay: '0.5s' }} />
      <Star className="absolute top-40 right-[20%] w-5 h-5 text-pink-400 animate-sparkle hidden lg:block" style={{ animationDelay: '1s' }} />
      <Sparkles className="absolute bottom-40 left-[10%] w-5 h-5 text-violet-400 animate-sparkle hidden lg:block" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 section-container max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-gray-300">4000+ so'z kutmoqda!</span>
            </div>

            <h1
              ref={headlineRef}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight opacity-0"
            >
              <span className="text-white">So'z yodlash</span>
              <br />
              <span className="text-gradient glow-text">jonga tegdimi?</span>
            </h1>

            <p
              ref={subheadlineRef}
              className="text-base sm:text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 mb-8 opacity-0"
            >
              Zerikarli kitoblarni unuting! Vizual xotira va o'yinlar yordamida 
              <span className="text-gradient font-bold"> kuniga 15 daqiqada </span> 
              yangi so'zlarni o'rganing. Hali hammasi BEPUL! 🎉
            </p>

            <div
              ref={buttonsRef}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-6 opacity-0"
            >
              <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 text-lg group">
                <Zap className="w-5 h-5 group-hover:animate-bounce" />
                <span>Hoziroq Boshlash</span>
              </button>
              <button className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2 text-lg">
                <TrendingUp className="w-5 h-5" />
                Natijalarni Ko'rish
              </button>
            </div>

            {/* Telegram Link */}
            <a
              href="https://t.me/sozyodla1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-[#8B5CF6] transition-colors group"
            >
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span className="text-sm">@sozyodla1 - yangiliklar kanali</span>
            </a>
          </div>

          {/* Right side - Interactive demo card */}
          <div className="flex justify-center lg:justify-end">
            <div
              ref={demoCardRef}
              onClick={() => setIsFlipped(!isFlipped)}
              className="word-card w-full max-w-sm cursor-pointer transform transition-all duration-500 hover:scale-105 opacity-0 group"
              style={{ perspective: '1000px' }}
            >
              {/* Card header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-violet-400" />
                  <span className="text-sm text-gray-400">Bugungi so'z</span>
                </div>
                <div className="coin w-8 h-8 text-sm">+5</div>
              </div>

              {/* Word content */}
              <div className={`transition-all duration-500 ${isFlipped ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
                <h3 className="text-3xl font-bold text-white mb-2">Serendipity</h3>
                <p className="text-violet-300 text-sm mb-4">/ˌser.ənˈdɪp.ə.ti/</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs">ot</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Tasodifiy xursandchilik, baxtiyorlik — kutmagan joydan yaxshi narsa topish
                </p>
              </div>

              {/* Flipped content - meaning */}
              <div className={`transition-all duration-500 ${isFlipped ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                <h3 className="text-xl font-bold text-white mb-3">Misollar:</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li className="flex items-start gap-2">
                    <Star className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>"Meeting her was pure serendipity."</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>"By serendipity, I found my dream job."</span>
                  </li>
                </ul>
              </div>

              {/* Card footer */}
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-gray-500">Bosib ko'ring!</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${star <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: '0 0 60px rgba(139, 92, 246, 0.4)' }}
              />
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto lg:mx-0">
          {[
            { value: '5,000+', label: "O'quvchi" },
            { value: '12M+', label: "So'z" },
            { value: '4.9', label: 'Baholash' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
        <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-gradient-to-b from-violet-400 to-pink-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
