import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import contentGrid from "@/assets/content-grid.jpg";

gsap.registerPlugin(ScrollTrigger);

const items = [
  { title: "Carousel Posts", emoji: "📱" },
  { title: "Infographics", emoji: "📊" },
  { title: "Podcast Thumbnails", emoji: "🎙️" },
  { title: "Reel Covers", emoji: "🎬" },
  { title: "Brand Graphics", emoji: "🎨" },
  { title: "Story Templates", emoji: "✨" },
];

const ShowcaseSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".showcase-item", { opacity: 0, y: 60, scale: 0.85 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: { amount: 0.6, from: "random" }, ease: "power3.out",
        scrollTrigger: { trigger: ".showcase-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding relative mesh-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="section-tag mb-3 block">Creative Work</span>
          <h2 className="section-heading">Content Showcase</h2>
        </div>

        <div className="showcase-grid grid grid-cols-2 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div key={item.title} className="showcase-item group relative aspect-square overflow-hidden rounded-2xl cursor-pointer">
              <img
                src={contentGrid}
                alt={item.title}
                loading="lazy"
                width={400}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                style={{ objectPosition: `${(i % 3) * 33}% ${Math.floor(i / 3) * 50}%` }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-end pb-8">
                <span className="text-3xl mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.emoji}</span>
                <span className="font-display text-sm font-medium text-foreground tracking-wider uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</span>
              </div>
              {/* Border glow */}
              <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/30 transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
