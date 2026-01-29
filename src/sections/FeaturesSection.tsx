import { useEffect, useRef, useState } from 'react';
import { Brain, Gamepad2, Zap, Image, Trophy, Clock, ChevronRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Image,
    title: 'Vizual Xotira',
    description: "Har bir so'z uchun maxsus chizilgan rasmlar va assotsiatsiyalar. Ko'z oldingizda tasavvur qiling, eslab qoling!",
    color: 'from-violet-500 to-purple-600',
    highlight: '🎨 4000+ rasm',
  },
  {
    icon: Gamepad2,
    title: "O'yinlashtirilgan Tizim",
    description: "Zerikarli darsliklarni unuting! Tangalar yig'ing, daraja oshiring va do'stlaringiz bilan bellashing.",
    color: 'from-pink-500 to-rose-600',
    highlight: '🎮 Level-up!',
  },
  {
    icon: Zap,
    title: 'Tezkor Natija',
    description: "Kuniga atigi 15 daqiqa shug'ullanib, IELTS lug'at boyligingizni tezda oshiring.",
    color: 'from-amber-500 to-orange-600',
    highlight: '⚡ 15 daqiqa',
  },
  {
    icon: Brain,
    title: 'Ilmiy Metod',
    description: "Spaced repetition va active recall texnikalari yordamida uzoq muddatli xotira shakllantiring.",
    color: 'from-cyan-500 to-blue-600',
    highlight: '🧠 Science-based',
  },
  {
    icon: Trophy,
    title: 'Mukofotlar Tizimi',
    description: "Har kuni o'qing, ketma-ketlikni uzmaymang va maxsus yutuqlarga ega bo'ling!",
    color: 'from-yellow-500 to-amber-600',
    highlight: '🏆 Streaks!',
  },
  {
    icon: Clock,
    title: 'Moslashuvchan Vaqtlar',
    description: "Metroda, kafeda, yoki uyda — qayerda bo'lishingizdan qat'iy nazar, o'rganishda davom eting.",
    color: 'from-emerald-500 to-green-600',
    highlight: '📱 Har qayerda',
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, rotateX: -10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          delay: index * 0.1,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
          },
        }
      );
    }, card);

    return () => ctx.revert();
  }, [index]);

  const Icon = feature.icon;

  return (
    <div
      ref={cardRef}
      className="feature-card opacity-0 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: '1000px' }}
    >
      {/* Highlight badge */}
      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
        isHovered ? 'scale-110' : ''
      }`}
        style={{ 
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
          border: '1px solid rgba(139, 92, 246, 0.3)'
        }}
      >
        {feature.highlight}
      </div>

      {/* Icon */}
      <div className={`icon-container mb-6 transition-transform duration-300 ${isHovered ? 'scale-110 rotate-6' : ''}`}>
        <Icon className="w-8 h-8 text-white" />
      </div>

      {/* Content */}
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
        {feature.title}
      </h3>
      <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4">
        {feature.description}
      </p>

      {/* Learn more link */}
      <div className="flex items-center gap-2 text-violet-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        <span>Batafsil</span>
        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>

      {/* Animated border gradient */}
      <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
        style={{ 
          background: `linear-gradient(135deg, ${feature.color.includes('violet') ? '#8B5CF620' : '#EC489920'} 0%, transparent 50%)`,
        }}
      />
    </div>
  );
}

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 bg-soz-dark overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full opacity-10 blur-[150px]"
          style={{ background: 'radial-gradient(ellipse, rgba(139, 92, 246, 0.3) 0%, transparent 60%)' }} 
        />
      </div>

      <div className="section-container max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-12 sm:mb-16 opacity-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-300">Nega bizni tanlashadi?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">Nega aynan </span>
            <span className="text-gradient">SozYodla?</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Zamonaviy texnologiyalar bilan tezkor natijaga erishing. 
            O'rganish hech qachon shunchalik qiziqarli bo'lmagan!
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
