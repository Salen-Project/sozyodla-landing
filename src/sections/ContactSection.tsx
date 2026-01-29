import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Gift, Star, Sparkles, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setIsSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full bg-soz-dark overflow-hidden">
      {/* CTA Section */}
      <div className="py-20 sm:py-28 relative">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-20 blur-[150px]"
            style={{ background: 'radial-gradient(ellipse, rgba(139, 92, 246, 0.4) 0%, transparent 60%)' }} 
          />
        </div>

        {/* Top border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

        <div className="section-container max-w-4xl mx-auto relative z-10">
          <div ref={contentRef} className="text-center opacity-0">
            {/* Gift icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-violet-500/30 to-pink-500/30 mb-8 animate-bounce-subtle">
              <Gift className="w-10 h-10 text-gradient" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              Bepul boshlang! 🎉
            </h2>
            <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-8">
              Bugun ro'yxatdan o'ting va birinchi 100 so'zni bepul o'rganing. 
              Keyin o'zingiz qaror qiling — yoqqanini davom ettirasizmi?
            </p>

            {/* Email subscription form */}
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto mb-10">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email manzilingiz..."
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
                    disabled={isSubscribed}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubscribed}
                  className={`px-6 py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                    isSubscribed
                      ? 'bg-green-500 text-white'
                      : 'btn-primary'
                  }`}
                >
                  {isSubscribed ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>A'zo bo'ldingiz!</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Boshlash</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Contact buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a
                href="https://t.me/usmankuloovv"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-5 h-5 group-hover:animate-bounce" />
                <span>Admin bilan yozishish</span>
              </a>
              <a
                href="https://t.me/sozyodla1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2 group"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span>Yangiliklarni kuzatib boring</span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Bepul boshlash</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>4.9/5 baholash</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                <span>5000+ o'quvchi</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="relative py-10 border-t border-white/10 opacity-0"
      >
        <div className="section-container max-w-6xl mx-auto">
          <div className="flex flex-col items-center gap-6">
            {/* Logo */}
            <div className="text-3xl font-black">
              <span className="text-gradient">Soz</span>
              <span className="text-white">Yodla</span>
            </div>

            {/* Tagline */}
            <p className="text-gray-500 text-center max-w-md">
              O'rganishni o'yinga aylantiramiz. Har kuni yangi so'zlar, yangi imkoniyatlar!
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors">Bosh sahifa</a>
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors">Narxlar</a>
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors">Blog</a>
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors">Yordam</a>
            </div>

            {/* Copyright */}
            <p className="text-gray-600 text-sm text-center">
              © 2025 SozYodla. Barcha huquqlar himoyalangan. ❤️ bilan yaratilgan
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
