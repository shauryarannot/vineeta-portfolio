import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    title: "Content Creation",
    icon: "✍️",
    items: ["Content writing & blogs", "Script development", "Video creation & editing", "Reel planning & execution"],
    gradient: "from-primary/10 to-transparent",
  },
  {
    title: "Social Media Management",
    icon: "📊",
    items: ["Community management", "Analytics tracking", "Growth strategies", "Brand voice development"],
    gradient: "from-accent/10 to-transparent",
  },
  {
    title: "Visual Storytelling",
    icon: "🎨",
    items: ["Carousel design", "Infographic creation", "Thumbnail design", "Brand identity"],
    gradient: "from-primary/5 via-accent/5 to-transparent",
  },
];

const tags = ["Content Creation", "Visual Storytelling", "Video Editing", "Social Strategy", "Copywriting", "Analytics"];

const SkillsSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards with stagger and rotation
      gsap.fromTo(".skill-card", { opacity: 0, y: 80, rotateY: -15 }, {
        opacity: 1, y: 0, rotateY: 0, duration: 0.9, stagger: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: ".skill-grid", start: "top 80%" },
      });

      // Tags fly in
      gsap.fromTo(".skill-tag", { opacity: 0, x: -30, scale: 0.8 }, {
        opacity: 1, x: 0, scale: 1, duration: 0.5, stagger: 0.07, ease: "back.out(1.7)",
        scrollTrigger: { trigger: ".skill-tags", start: "top 90%" },
      });

      // Heading
      gsap.fromTo(".skills-heading", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: ".skills-heading", start: "top 85%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 skills-heading">
          <span className="section-tag mb-3 block">Expertise</span>
          <h2 className="section-heading">What I Do</h2>
        </div>

        <div className="skill-grid grid grid-cols-1 md:grid-cols-3 gap-8 mb-20" style={{ perspective: "1000px" }}>
          {skills.map((s) => (
            <div key={s.title} className="skill-card gradient-border p-8 hover-lift group relative overflow-hidden">
              {/* Gradient glow on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              <div className="relative z-10">
                <span className="text-4xl mb-5 block group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 origin-center inline-block">{s.icon}</span>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-5 group-hover:text-gradient transition-colors duration-500">{s.title}</h3>
                <ul className="space-y-3">
                  {s.items.map((item, i) => (
                    <li key={item} className="text-sm font-body text-muted-foreground flex items-start gap-3 group-hover:text-foreground/70 transition-colors duration-500" style={{ transitionDelay: `${i * 50}ms` }}>
                      <span className="text-primary mt-0.5 text-[10px]">●</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="skill-tags flex flex-wrap justify-center gap-3">
          {tags.map((t) => (
            <span key={t} className="skill-tag px-6 py-3 text-sm font-display border border-border/40 rounded-full text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-500 cursor-default">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
