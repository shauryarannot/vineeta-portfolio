import { useEffect, useRef } from "react";
import gsap from "gsap";
import heroImg from "@/assets/vineeta-hero.png";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const orbRef1 = useRef<HTMLDivElement>(null);
  const orbRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.fromTo(
        [orbRef1.current, orbRef2.current],
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 2, stagger: 0.3 },
        0
      );

      tl.fromTo(
        bgTextRef.current,
        { opacity: 0, yPercent: 20, skewY: 5 },
        { opacity: 0.04, yPercent: 0, skewY: 0, duration: 1.5 },
        0.2
      );

      const chars = nameRef.current?.querySelectorAll(".char");
      if (chars) {
        tl.fromTo(
          chars,
          { opacity: 0, y: 80, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            stagger: 0.06,
            ease: "back.out(1.7)",
          },
          0.4
        );
      }

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, x: -30, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1,
          x: 0,
          clipPath: "inset(0 0% 0 0)",
          duration: 1,
          ease: "power4.out",
        },
        0.9
      );

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "elastic.out(1, 0.5)",
        },
        1.2
      );

      tl.fromTo(
        imgRef.current,
        { opacity: 0, scale: 0.85, y: 40, clipPath: "circle(0% at 50% 50%)" },
        {
          opacity: 1,
          scale: 1,
          y: -40,
          clipPath: "circle(90% at 50% 50%)",
          duration: 1.5,
          ease: "power3.inOut",
        },
        0.6
      );

      gsap.to(bgTextRef.current, {
        yPercent: 40,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(imgRef.current, {
        yPercent: 10,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nameText = "VINEETA";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden noise-overlay"
    >
      <div
        ref={orbRef1}
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, hsl(250 90% 65% / 0.15), transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        ref={orbRef2}
        className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full opacity-0 animate-morph"
        style={{
          background:
            "radial-gradient(circle, hsl(30 60% 70% / 0.1), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 100% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        ref={bgTextRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-display text-[18vw] md:text-[14vw] font-bold tracking-[0.2em] text-foreground whitespace-nowrap">
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center pt-24">
        <div className="space-y-8 lg:space-y-10 overflow-hidden">
          <h1
            ref={nameRef}
            className="font-heading font-black tracking-tight text-foreground leading-[0.85] whitespace-nowrap text-[clamp(3rem,7vw,9rem)]"
            style={{ perspective: "600px" }}
          >
            {nameText.split("").map((char, i) => (
              <span
                key={i}
                className="char inline-block"
                style={{ opacity: 0 }}
              >
                {char}
              </span>
            ))}
          </h1>

          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-primary" />
            <p
              ref={subtitleRef}
              className="text-sm md:text-base text-muted-foreground font-display font-light tracking-[0.25em] uppercase opacity-0"
            >
              Social Media · Content · Strategy
            </p>
          </div>

          <a
            ref={ctaRef}
            href="#projects"
            className="group inline-flex items-center gap-4 px-8 py-4 border border-primary/50 text-primary-foreground font-display font-medium text-sm tracking-[0.2em] uppercase rounded-full opacity-0 relative overflow-hidden transition-all duration-700 hover:border-primary"
          >
            <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 text-primary group-hover:text-primary-foreground transition-colors duration-500">
              View Work
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="relative z-10 text-primary group-hover:text-primary-foreground group-hover:translate-x-1 transition-all duration-500"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div
          ref={imgRef}
          className="relative flex justify-center lg:justify-end opacity-0 -translate-y-10 will-change-transform"
        >
          <div className="relative">
            <div className="absolute -inset-8 border border-primary/10 rounded-full animate-rotate-slow" />
            <div
              className="absolute -inset-4 animate-morph"
              style={{
                background:
                  "linear-gradient(135deg, hsl(250 90% 65% / 0.15), hsl(30 60% 70% / 0.1))",
                filter: "blur(40px)",
              }}
            />
            <img
              src={heroImg}
              alt="Vineeta - Social Media Manager"
              className="relative w-[22rem] sm:w-[26rem] md:w-[30rem] lg:w-[34rem] drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-[10px] font-display text-muted-foreground tracking-[0.3em] uppercase">
          Scroll
        </span>
        <div className="w-5 h-9 border border-muted-foreground/30 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-primary rounded-full animate-scroll-indicator" />
        </div>
      </div> */}
    </section>
  );
};

export default HeroSection;