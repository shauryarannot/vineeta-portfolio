import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: "2023", title: "Teach for India", desc: "Fellow Support — empowering communities through education and outreach.", accent: true },
  { year: "2023", title: "Thrift C.U.L.T", desc: "Built a sustainable thrift fashion brand with a growing Instagram community." },
  { year: "2024", title: "Pixelathon 7.0", desc: "Content Team Head — led creative strategy for a major university event.", accent: true },
  { year: "2025", title: "Academic Research", desc: "Exploring communication theories and digital media impact as an MA student." },
];

const JourneySection = () => {
  const ref = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animated timeline line
      gsap.fromTo(lineRef.current, { scaleY: 0 }, {
        scaleY: 1, duration: 1.5, ease: "power2.inOut",
        scrollTrigger: { trigger: lineRef.current, start: "top 80%", end: "bottom 60%", scrub: 1 },
      });

      // Timeline items stagger from alternating sides
      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, x: i % 2 === 0 ? -60 : 60, scale: 0.95 }, {
          opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // Dots pulse on appear
      gsap.utils.toArray<HTMLElement>(".timeline-dot").forEach((el) => {
        gsap.fromTo(el, { scale: 0 }, {
          scale: 1, duration: 0.5, ease: "elastic.out(1, 0.5)",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="journey" className="section-padding relative mesh-bg">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <span className="section-tag mb-3 block">Experience</span>
          <h2 className="section-heading">My Journey</h2>
        </div>

        <div className="relative">
          {/* Animated line */}
          <div ref={lineRef} className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px origin-top" style={{
            background: "linear-gradient(to bottom, hsl(250 90% 65% / 0.5), hsl(250 90% 65% / 0.1))",
          }} />

          <div className="space-y-16">
            {timeline.map((item, i) => (
              <div key={i} className={`timeline-item relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                {/* Dot */}
                <div className="timeline-dot absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="w-4 h-4 bg-primary rounded-full ring-4 ring-background relative">
                    <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20" />
                  </div>
                </div>

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className={`glass-card p-6 hover-lift ${item.accent ? 'gradient-border' : 'editorial-border'}`}>
                    <span className="section-tag">{item.year}</span>
                    <h3 className="font-heading text-xl font-semibold text-foreground mt-2">{item.title}</h3>
                    <p className="text-sm font-body text-muted-foreground mt-2 leading-relaxed">{item.desc}</p>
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

export default JourneySection;
