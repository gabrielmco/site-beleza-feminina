import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IntroOverlay from "../components/introOverlay";
import Banner from "../components/banner";
import Cases from "../components/cases";
import VeloraSections from "../components/veloraSections";

gsap.registerPlugin(ScrollTrigger);

let tl = gsap.timeline();

const homeAnimation = completeAnimation => {
  tl.clear();
  tl.set(".main-image", {
    autoAlpha: 1,
    clipPath: "inset(0 0 0 100%)",
    scale: 1.04
  })
    .set(".line span", {
      yPercent: 108,
      skewY: 7,
      autoAlpha: 0
    })
    .set(".main-eyebrow, .main-copy, .btn-row", {
      y: 22,
      autoAlpha: 0
    })
    .to(".intro-progress i", 0.72, {
      scaleX: 1,
      ease: "expo.inOut"
    })
    .to(".intro-brand", 0.44, {
      y: -22,
      autoAlpha: 0,
      ease: "expo.inOut"
    })
    .to(".overlay-top", 0.58, {
      height: 0,
      ease: "expo.inOut",
      stagger: 0.1
    }, "-=0.08")
    .to(".overlay-bottom", 0.58, {
      width: 0,
      ease: "expo.inOut",
      delay: -0.38,
      stagger: {
        amount: 0.1
      }
    })
    .to(".intro-overlay", 0, {
      css: { display: "none" }
    })
    .to(".line span", 0.98, {
      yPercent: 0,
      skewY: 0,
      autoAlpha: 1,
      ease: "expo.out",
      stagger: {
        amount: 0.2
      }
    })
    .to(".main-image", 1.08, {
      clipPath: "inset(0 0 0 0%)",
      scale: 1,
      ease: "expo.out"
    }, "<")
    .to(
      ".main-eyebrow, .main-copy",
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.82,
        ease: "expo.out",
        stagger: 0.06
      },
      "<+=0.12"
    )
    .to(
      ".btn-row",
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.78,
        ease: "expo.out"
      },
      "<+=0.12"
    )
    .call(completeAnimation);
};

const Home = ({ dimensions }) => {
  const [animationComplete, setAnimationComplete] = useState(false);

  const completeAnimation = () => {
    setAnimationComplete(true);
  };

  useEffect(() => {
    homeAnimation(completeAnimation);
    const introFallback = setTimeout(() => {
      gsap.set(".intro-overlay", { display: "none" });
      completeAnimation();
    }, 5200);

    return () => clearTimeout(introFallback);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.08,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85
    });

    let frame;
    const raf = time => {
      lenis.raf(time);
      ScrollTrigger.update();
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!animationComplete) {
      return undefined;
    }

    const textTargets = gsap.utils.toArray(
      [
        ".collection-intro h2",
        ".collection-intro p",
        ".velora-section-copy h2",
        ".velora-section-copy p",
        ".textures-panel h2",
        ".textures-panel p",
        ".manifesto-copy h2",
        ".manifesto-copy p",
        ".gallery-heading h2",
        ".testimonials-heading h2",
        ".ritual-step h3",
        ".ritual-step p",
        ".final-card-content h2"
      ].join(", ")
    );

    textTargets.forEach(element => {
      if (element.dataset.splitReveal === "true") {
        return;
      }
      const text = element.textContent.replace(/\s+/g, " ").trim();
      element.dataset.splitReveal = "true";
      element.setAttribute("aria-label", text);
      element.innerHTML = text
        .split(" ")
        .map(word => `<span class="split-word" aria-hidden="true">${word}</span>`)
        .join(" ");
    });

    const revealElements = gsap.utils
      .toArray(".velora-reveal")
      .filter(element => !element.classList.contains("velora-section"));
    const splitWords = textTargets.flatMap(element => gsap.utils.toArray(element.querySelectorAll(".split-word")));
    const caseElements = gsap.utils.toArray(".case");
    const imageMaskElements = gsap.utils.toArray(".velora-image-shell, .textures-image, .gallery-grid img, .final-card");

    gsap.set(revealElements, {
      y: 30,
      autoAlpha: 0,
      force3D: true
    });
    gsap.set(splitWords, {
      yPercent: 80,
      autoAlpha: 0,
      force3D: true
    });
    gsap.set(caseElements, {
      clipPath: "inset(18% 0 18% 0)",
      y: 34,
      autoAlpha: 0,
      force3D: true
    });
    gsap.set(imageMaskElements, {
      clipPath: "inset(12% 0 12% 0)",
      y: 28,
      autoAlpha: 0,
      force3D: true
    });
    gsap.set(".case-image img", {
      scale: 1.14,
      force3D: true
    });

    const revealTweens = gsap.utils
      .toArray(revealElements)
      .map(element =>
        gsap.fromTo(
          element,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true
            }
          }
        )
      );

    const textRevealTweens = textTargets.map(element =>
      gsap.fromTo(
        element.querySelectorAll(".split-word"),
        {
          yPercent: 80,
          autoAlpha: 0
        },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.92,
          ease: "expo.out",
          stagger: 0.018,
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true
          }
        }
      )
    );

    const collectionTweens = caseElements.map((element, index) => {
      const image = element.querySelector(".case-image img");
      const tween = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: "top 86%",
          once: true
        }
      });

      tween.fromTo(
        element,
        {
          clipPath: "inset(18% 0 18% 0)",
          y: 34,
          autoAlpha: 0
        },
        {
          clipPath: "inset(0% 0 0% 0)",
          y: 0,
          autoAlpha: 1,
          duration: 1.08,
          delay: index * 0.035,
          ease: "expo.out"
        }
      );

      if (image) {
        tween.fromTo(
          image,
          { scale: 1.14 },
          {
            scale: 1,
            duration: 1.45,
            ease: "expo.out"
          },
          "<"
        );
      }

      return tween;
    });

    const imageMaskTweens = gsap.utils
      .toArray(imageMaskElements)
      .map(element =>
        gsap.fromTo(
          element,
          {
            clipPath: "inset(12% 0 12% 0)",
            y: 28,
            autoAlpha: 0
          },
          {
            clipPath: "inset(0% 0 0% 0)",
            y: 0,
            autoAlpha: 1,
            duration: 1.16,
            ease: "expo.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true
            }
          }
        )
      );

    const parallaxTweens = gsap.utils.toArray(".gallery-grid img").map((element, index) =>
      gsap.to(element, {
        yPercent: index % 2 === 0 ? -7 : 7,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7
        }
      })
    );

    ScrollTrigger.refresh();
    ScrollTrigger.update();

    return () => {
      [...revealTweens, ...textRevealTweens, ...collectionTweens, ...imageMaskTweens, ...parallaxTweens].forEach(tween => {
        if (tween.scrollTrigger) {
          tween.scrollTrigger.kill();
        }
        tween.kill();
      });
    };
  }, [animationComplete]);

  useEffect(() => {
    if (!animationComplete) {
      return undefined;
    }

    const marquee = document.querySelector(".testimonial-marquee");
    const track = document.querySelector(".testimonial-track");
    const firstSet = document.querySelector(".testimonial-set");

    if (!marquee || !track || !firstSet) {
      return undefined;
    }

    let x = 0;
    let distance = 0;
    let hovered = false;
    let pointerDown = false;
    let startX = 0;
    let startTrackX = 0;
    const speed = 0.62;

    const wrapX = value => {
      if (!distance) {
        return value;
      }

      const wrapped = ((value % distance) + distance) % distance;
      return wrapped === 0 ? 0 : wrapped - distance;
    };

    const measure = () => {
      const trackStyle = window.getComputedStyle(track);
      const gap = parseFloat(trackStyle.columnGap || trackStyle.gap || 0) || 0;
      distance = firstSet.offsetWidth + gap;
      x = wrapX(x);
      gsap.set(track, { x });
    };

    const tick = () => {
      if (!distance || hovered || pointerDown) {
        return;
      }

      x = wrapX(x - speed * gsap.ticker.deltaRatio(60));
      gsap.set(track, { x });
    };

    const pause = () => {
      hovered = true;
    };

    const resume = () => {
      hovered = false;
    };

    const onPointerDown = event => {
      pointerDown = true;
      startX = event.clientX;
      startTrackX = x;
      marquee.classList.add("is-dragging");
    };

    const onPointerMove = event => {
      if (!pointerDown || !distance) {
        return;
      }

      x = wrapX(startTrackX + event.clientX - startX);
      gsap.set(track, { x });
    };

    const onPointerUp = () => {
      pointerDown = false;
      marquee.classList.remove("is-dragging");
    };

    measure();
    gsap.ticker.add(tick);
    marquee.addEventListener("mouseenter", pause);
    marquee.addEventListener("mouseleave", resume);
    marquee.addEventListener("focusin", pause);
    marquee.addEventListener("focusout", resume);
    marquee.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", measure);

    return () => {
      gsap.ticker.remove(tick);
      marquee.removeEventListener("mouseenter", pause);
      marquee.removeEventListener("mouseleave", resume);
      marquee.removeEventListener("focusin", pause);
      marquee.removeEventListener("focusout", resume);
      marquee.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", measure);
    };
  }, [animationComplete]);

  useEffect(() => {
    let vh = dimensions.height * 0.01;
    document.documentElement.style.setProperty("--vh", `${vh}px`);
  }, [dimensions.width, dimensions.height]);

  return (
    <>
      {animationComplete === false ? <IntroOverlay /> : ""}
      <Banner />
      <Cases />
      <VeloraSections />
    </>
  );
};

export default Home;
