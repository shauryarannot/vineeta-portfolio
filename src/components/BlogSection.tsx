import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const blogs = [
  { title: "5 Reasons to Thrift in 2026", tag: "Lifestyle", emoji: "🛍️" },
  { title: "Social Media Marketing Guide", tag: "Marketing", emoji: "📈" },
  { title: "How I Create Original Content", tag: "Creative", emoji: "💡" },
];

const BlogSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".blog-card", { opacity: 0, y: 60, rotateX: -10 }, {
        opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".blog-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="blog" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="section-tag mb-3 block">Writing</span>
          <h2 className="section-heading">Blogs & Articles</h2>
        </div>

        <div className="blog-grid grid grid-cols-1 md:grid-cols-3 gap-8" style={{ perspective: "800px" }}>
          {blogs.map((b) => (
            <div key={b.title} className="blog-card gradient-border overflow-hidden hover-lift group cursor-pointer">
              {/* Header with emoji */}
              <div className="h-52 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-card to-accent/5" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{
                  background: "radial-gradient(circle at 50% 50%, hsl(250 90% 65% / 0.15), transparent 70%)",
                }} />
                <span className="text-6xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 relative z-10">{b.emoji}</span>
                <span className="absolute top-4 right-4 text-[10px] font-display tracking-[0.2em] uppercase text-muted-foreground/50 group-hover:text-primary/50 transition-colors duration-500">{b.tag}</span>
              </div>
              <div className="p-7 space-y-4 relative">
                <span className="section-tag">{b.tag}</span>
                <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-500 leading-snug">
                  {b.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-sm font-display text-muted-foreground group-hover:text-primary transition-all duration-500">
                  Read More
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
