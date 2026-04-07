import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  { label: "Followers Gained", value: "2.5K+", icon: "👥" },
  { label: "Engagement Rate", value: "8.2%", icon: "💬" },
  { label: "Content Pieces", value: "500+", icon: "📸" },
  { label: "Brands Managed", value: "5+", icon: "🏷️" },
];

const bars = [
  { label: "Instagram Reach", pct: 78 },
  { label: "Engagement Rate", pct: 65 },
  { label: "Content Output", pct: 90 },
  { label: "Client Satisfaction", pct: 95 },
];

const AnalyticsSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Metric cards
      gsap.fromTo(".metric-card", { opacity: 0, y: 40, scale: 0.9 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.5)",
        scrollTrigger: { trigger: ".metrics-grid", start: "top 80%" },
      });

      // Animated progress bars
      gsap.utils.toArray<HTMLElement>(".progress-fill").forEach((el) => {
        const width = el.getAttribute("data-width") || "0";
        gsap.fromTo(el, { width: "0%" }, {
          width: width + "%", duration: 1.5, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      // Growth card
      gsap.fromTo(".growth-card", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".growth-card", start: "top 85%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding relative mesh-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="section-tag mb-3 block">Impact</span>
          <h2 className="section-heading">Results & Insights</h2>
        </div>

        <div className="metrics-grid grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {metrics.map((m) => (
            <div key={m.label} className="metric-card gradient-border p-8 text-center hover-lift group">
              <span className="text-3xl mb-4 block group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">{m.icon}</span>
              <p className="font-display text-3xl md:text-4xl font-bold text-primary">{m.value}</p>
              <p className="text-xs font-display text-muted-foreground mt-2 tracking-wider uppercase">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Growth bars */}
        <div className="growth-card glass-card p-8 md:p-10">
          <h3 className="font-heading text-xl font-semibold text-foreground mb-8">Growth Overview</h3>
          <div className="space-y-6">
            {bars.map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between text-sm font-display mb-2">
                  <span className="text-muted-foreground tracking-wider">{bar.label}</span>
                  <span className="text-foreground font-medium">{bar.pct}%</span>
                </div>
                <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
                  <div
                    className="progress-fill h-full rounded-full relative"
                    data-width={bar.pct}
                    style={{
                      background: "linear-gradient(90deg, hsl(250 90% 65%), hsl(250 90% 75%))",
                      width: "0%",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsSection;
