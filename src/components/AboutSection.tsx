import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImg from "@/assets/vineeta-about.png";

gsap.registerPlugin(ScrollTrigger);

const interests = ["Video Creation", "Editing", "Writing", "Dancing", "Shopping"];

const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal with clip-path
      gsap.fromTo(".about-img", { clipPath: "inset(100% 0 0 0)" }, {
        clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power4.inOut",
        scrollTrigger: { trigger: ".about-img", start: "top 80%" },
      });

      // Text elements stagger
      gsap.fromTo(".about-text", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".about-text-wrap", start: "top 80%" },
      });

      // Interest tags
      gsap.fromTo(".interest-tag", { opacity: 0, scale: 0.8, y: 20 }, {
        opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "back.out(1.7)",
        scrollTrigger: { trigger: ".interest-wrap", start: "top 85%" },
      });

      // Floating tags
      gsap.fromTo(".float-tag", { opacity: 0, scale: 0 }, {
        opacity: 1, scale: 1, duration: 0.6, stagger: 0.2, ease: "elastic.out(1, 0.5)",
        scrollTrigger: { trigger: ".about-img", start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="about" className="section-padding relative mesh-bg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Image */}
        <div className="about-img flex justify-center relative">
          <div className="relative">
            <div className="absolute -inset-6 border border-primary/15 rounded-3xl rotate-3 transition-transform duration-700 hover:rotate-1" />
            <div className="absolute -inset-3 rounded-3xl" style={{
              background: "linear-gradient(135deg, hsl(250 90% 65% / 0.1), transparent 60%)",
              filter: "blur(20px)",
            }} />
            <img
              src={aboutImg}
              alt="Vineeta"
              loading="lazy"
              width={800}
              height={800}
              className="relative w-72 md:w-96 rounded-3xl"
            />
            {/* Floating tags */}
            <div className="float-tag absolute -right-6 top-8 glass-card px-4 py-2.5 text-sm font-display text-foreground animate-float">
              🎬 Creator
            </div>
            <div className="float-tag absolute -left-6 bottom-16 glass-card px-4 py-2.5 text-sm font-display text-foreground animate-float" style={{ animationDelay: "2s" }}>
              📱 Strategist
            </div>
            <div className="float-tag absolute right-4 bottom-4 glass-card px-3 py-2 text-xs font-display text-primary animate-float" style={{ animationDelay: "4s" }}>
              ✨ 21 y/o
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="about-text-wrap space-y-7">
          <div className="about-text">
            <span className="section-tag mb-3 block">About me</span>
            <h2 className="section-heading">
              Hi, I'm <span className="text-gradient">Vineeta!</span>
            </h2>
          </div>
          <p className="about-text text-muted-foreground font-body text-lg leading-relaxed">
            I'm a 21-year-old MA Communication student who speaks English and Hindi. 
            I'm passionate about telling stories through social media — from crafting viral reels 
            to building community-driven brands.
          </p>
          <div className="about-text interest-wrap">
            <p className="section-tag mb-4">Interests</p>
            <div className="flex flex-wrap gap-3">
              {interests.map((tag) => (
                <span
                  key={tag}
                  className="interest-tag px-5 py-2.5 text-sm font-display border border-border/50 rounded-full text-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-500 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
