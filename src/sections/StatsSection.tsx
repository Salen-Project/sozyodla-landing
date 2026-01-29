import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, BookOpen, Star, Trophy, Target, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StatItemProps {
  value: string;
  label: string;
  icon: React.ElementType;
  delay: number;
  suffix?: string;
}

function StatItem({ value, label, icon: Icon, delay, suffix = '' }: StatItemProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const itemRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const item = itemRef.current;
    if (!item) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;

          gsap.fromTo(
            item,
            { opacity: 0, y: 40, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.7, delay: delay * 0.15, ease: 'back.out(1.2)' }
          );

          const numericMatch = value.match(/[\d.,]+/);
          if (numericMatch) {
            const numericValue = parseFloat(numericMatch[0].replace(/,/g, ''));
            
            gsap.to(
              { val: 0 },
              {
                val: numericValue,
                duration: 2.5,
                delay: delay * 0.15,
                ease: 'power2.out',
                onUpdate: function () {
                  const current = Math.floor(this.targets()[0].val);
                  if (numericValue >= 1000000) {
                    setDisplayValue((current / 1000000).toFixed(0));
                  } else if (numericValue >= 1000) {
                    setDisplayValue(current.toLocaleString());
                  } else {
                    setDisplayValue(current.toString());
                  }
                },
              }
            );
          } else {
            setDisplayValue(value);
          }
        },
      });
    }, item);

    return () => ctx.revert();
  }, [value, delay]);

  return (
    <div ref={itemRef} className="relative group opacity-0">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-2">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/30 to-pink-500/30 mb-4 mx-auto">
          <Icon className="w-7 h-7 text-violet-400" />
        </div>
        <div className="text-4xl sm:text-5xl md:text-6xl font-black text-gradient mb-2 text-center">
          {displayValue}
          {suffix}
        </div>
        <div className="text-sm sm:text-base text-gray-400 text-center">{label}</div>
      </div>
    </div>
  );
}

export default function StatsSection() {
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

  const stats = [
    { value: '5000', label: "Faol O'quvchi", icon: Users, suffix: '+' },
    { value: '12000000', label: "Yodlangan So'z", icon: BookOpen, suffix: '+' },
    { value: '4.9', label: 'Foydalanuvchi Bahosi', icon: Star, suffix: '/5' },
    { value: '15000', label: 'Kunlik Mashg\'ulot', icon: Target, suffix: '+' },
    { value: '98', label: 'Muvaffaqiyat Foizi', icon: Trophy, suffix: '%' },
    { value: '15', label: 'Daqiqa Kuniga', icon: Zap, suffix: '' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 bg-soz-dark overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-3 h-3 rounded-full bg-violet-500/50 animate-float hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-4 h-4 rounded-full bg-pink-500/50 animate-float-reverse hidden lg:block" />

      <div className="section-container max-w-6xl mx-auto">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-12 sm:mb-16 opacity-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">Raqamlar </span>
            <span className="text-gradient">gapirmoqda</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Biz bilan o'qiyotgan minglab odamlar allaqachon natijalarga erishdi!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
              delay={index}
              suffix={stat.suffix}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
