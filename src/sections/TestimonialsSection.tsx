import { useEffect, useRef } from 'react';
import { Star, Quote, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Diyora K.',
    role: 'IELTS talabasi',
    avatar: 'D',
    content: "2 oy ichida 4000+ so'z o'rgandim! IELTS imtihonimda 7.5 ball oldim. SozYodla hayotimni o'zgartirdi!",
    rating: 5,
    progress: '+4,200 so\'z',
  },
  {
    name: 'Jasur M.',
    role: 'Dasturchi',
    avatar: 'J',
    content: "Kuniga metroda 15 daqiqa vaqt ajrataman. O'yinlar tufayli o'rganish zerikmaydi, aksincha qiziqarli!",
    rating: 5,
    progress: '45 kun streak',
  },
  {
    name: 'Nilufar A.',
    role: 'Tibbiyot talabasi',
    avatar: 'N',
    content: "Vizual xotira usuli ajoyib ishlaydi! So'zlarni endi uzoq vaqt eslab qolaman. Tavsiya etaman!",
    rating: 5,
    progress: 'Level 23',
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { opacity: 0, x: index % 2 === 0 ? -50 : 50, rotateY: index % 2 === 0 ? -10 : 10 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.8,
          delay: index * 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        }
      );
    }, card);

    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="relative p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-violet-500/30 transition-all duration-500 hover:-translate-y-2 opacity-0 group"
    >
      {/* Quote icon */}
      <Quote className="absolute top-6 right-6 w-8 h-8 text-violet-500/30" />

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
        "{testimonial.content}"
      </p>

      {/* Progress badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 mb-6">
        <TrendingUp className="w-4 h-4 text-violet-400" />
        <span className="text-sm text-violet-300 font-medium">{testimonial.progress}</span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
          {testimonial.avatar}
        </div>
        <div>
          <div className="text-white font-semibold">{testimonial.name}</div>
          <div className="text-gray-500 text-sm">{testimonial.role}</div>
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: '0 0 40px rgba(139, 92, 246, 0.2)' }}
      />
    </div>
  );
}

export default function TestimonialsSection() {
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
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="section-container max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-12 sm:mb-16 opacity-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">Foydalanuvchilar </span>
            <span className="text-gradient">nima deydi?</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Haqiqiy odamlar, haqiqiy natijalar. Ularning muvaffaqiyat hikoyalari bilan tanishing!
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
