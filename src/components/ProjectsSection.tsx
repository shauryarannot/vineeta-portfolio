import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import thriftImg from "@/assets/project-thrift.jpg";
import pixelImg from "@/assets/project-pixelathon.jpg";
import pookieImg from "@/assets/project-pookie.jpg";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Thrift C.U.L.T",
    subtitle: "Sustainable Fashion Brand",
    img: thriftImg,
    brief: "Build an engaged community around sustainable thrift fashion on Instagram.",
    solution: "Crafted a content calendar with reels, carousel posts, and interactive stories to drive engagement.",
    stats: [
      { label: "DM Increase", value: "+10%" },
      { label: "Comments", value: "3 → 15" },
      { label: "Reach Growth", value: "+25%" },
    ],
  },
  {
    title: "Pixelathon 7.0",
    subtitle: "University Photography Event",
    img: pixelImg,
    brief: "Lead content strategy for a major inter-college photography competition.",
    solution: "Developed theme-based promotional content, managed social handles, and coordinated team efforts.",
    stats: [
      { label: "Engagement", value: "+5%" },
      { label: "Registrations", value: "200+" },
      { label: "Reach", value: "15K+" },
    ],
  },
  {
    title: "Pookie Patch",
    subtitle: "Eco-Friendly Brand",
    img: pookieImg,
    brief: "Create branding and social presence for an eco-friendly lifestyle brand.",
    solution: "Developed brand voice, eco-friendly messaging, and a visual identity that resonated with Gen Z.",
    stats: [
      { label: "Sales Growth", value: "5% → 12%" },
      { label: "Followers", value: "+40%" },
      { label: "Brand Recall", value: "High" },
    ],
  },
];

const ProjectsSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-block").forEach((el) => {
        // Image reveal
        const img = el.querySelector(".project-img");
        if (img) {
          gsap.fromTo(img, { clipPath: "inset(0 100% 0 0)", scale: 1.1 }, {
            clipPath: "inset(0 0% 0 0)", scale: 1, duration: 1.2, ease: "power4.inOut",
            scrollTrigger: { trigger: el, start: "top 75%" },
          });
        }

        // Content slide
        const content = el.querySelector(".project-content");
        if (content) {
          gsap.fromTo(content, { opacity: 0, y: 50 }, {
            opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 70%" },
          });
        }

        // Stats counter
        const stats = el.querySelectorAll(".stat-card");
        gsap.fromTo(stats, { opacity: 0, y: 30, scale: 0.9 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)",
          scrollTrigger: { trigger: el, start: "top 60%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="section-tag mb-3 block">Portfolio</span>
          <h2 className="section-heading">Case Studies</h2>
        </div>

        <div className="space-y-40">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="project-block grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              {/* Image */}
              <div className={`${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                <div className="relative group overflow-hidden rounded-2xl">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={800}
                    height={600}
                    className="project-img w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                  {/* Number overlay */}
                  <span className="absolute bottom-6 left-6 font-display text-8xl font-bold text-foreground/5">
                    0{i + 1}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className={`project-content space-y-7 ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                <div>
                  <span className="section-tag mb-2 block">{p.subtitle}</span>
                  <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">{p.title}</h3>
                </div>

                <div className="space-y-5">
                  <div className="glass-card p-5 rounded-xl">
                    <h4 className="text-xs font-display font-semibold text-primary uppercase tracking-[0.2em] mb-2">The Brief</h4>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">{p.brief}</p>
                  </div>
                  <div className="glass-card p-5 rounded-xl">
                    <h4 className="text-xs font-display font-semibold text-primary uppercase tracking-[0.2em] mb-2">Solution</h4>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">{p.solution}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {p.stats.map((s) => (
                    <div key={s.label} className="stat-card gradient-border p-5 text-center">
                      <p className="font-display text-2xl md:text-3xl font-bold text-primary">{s.value}</p>
                      <p className="text-[11px] font-display text-muted-foreground mt-1.5 tracking-wider uppercase">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
