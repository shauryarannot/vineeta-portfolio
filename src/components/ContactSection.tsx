import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { label: "Instagram", href: "#", icon: "IG" },
  { label: "LinkedIn", href: "#", icon: "LI" },
  { label: "Twitter", href: "#", icon: "TW" },
];

const ContactSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading split reveal
      gsap.fromTo(".contact-line", { opacity: 0, y: 60, skewY: 4 }, {
        opacity: 1, y: 0, skewY: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-heading", start: "top 80%" },
      });

      gsap.fromTo(".contact-sub", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7,
        scrollTrigger: { trigger: ".contact-sub", start: "top 85%" },
      });

      gsap.fromTo(".contact-cta", { opacity: 0, scale: 0.8 }, {
        opacity: 1, scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)",
        scrollTrigger: { trigger: ".contact-cta", start: "top 90%" },
      });

      gsap.fromTo(".social-link", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.1,
        scrollTrigger: { trigger: ".social-links", start: "top 90%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="contact" className="section-padding relative overflow-hidden">
      {/* Background decorative text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-display text-[20vw] font-bold text-foreground/[0.02] tracking-widest">HELLO</span>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <span className="section-tag mb-6 block">Connect</span>
        <div className="contact-heading mb-8">
          <div className="overflow-hidden">
            <h2 className="contact-line font-heading text-5xl md:text-6xl lg:text-8xl font-bold text-foreground">
              Let's work
            </h2>
          </div>
          <div className="overflow-hidden">
            <h2 className="contact-line font-heading text-5xl md:text-6xl lg:text-8xl font-bold">
              <span className="text-gradient">together</span><span className="text-primary">.</span>
            </h2>
          </div>
        </div>
        <p className="contact-sub text-muted-foreground font-body text-lg mb-12 max-w-lg mx-auto leading-relaxed">
          Have a project in mind? I'd love to hear from you. Let's create something amazing.
        </p>

        <a
          href="mailto:vineeta@example.com"
          className="contact-cta group inline-flex items-center gap-3 px-10 py-5 border border-primary/50 font-display font-medium text-sm tracking-[0.2em] uppercase rounded-full relative overflow-hidden transition-all duration-700 hover:border-primary hover:shadow-[var(--glow-primary-strong)]"
        >
          <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          <span className="relative z-10 text-primary group-hover:text-primary-foreground transition-colors duration-500">Get in Touch</span>
        </a>

        <div className="social-links flex justify-center gap-5 mt-14">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="social-link w-12 h-12 rounded-full border border-border/50 flex items-center justify-center text-xs font-display text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-500"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-border/30">
          <p className="text-xs font-display text-muted-foreground/60 tracking-wider">
            © 2026 Vineeta. Crafted with passion.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
