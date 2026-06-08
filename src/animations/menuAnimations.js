import gsap from "gsap";

let tl = gsap.timeline();

export const openMenu = width => {
  tl.clear();
  tl.to("nav", 0, {
    css: { display: "block" }
  })
    .fromTo(
      "nav",
      {
        autoAlpha: 0,
        y: -24
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        ease: "expo.out"
      }
    )
    .to("body", 0, { css: { overflow: "hidden" } })
    .to(
      ".App",
      1,
      {
        y: width <= 654 ? "58vh" : window.innerHeight / 2,
        ease: "expo.inOut"
      },
      "-=0.62"
    )
    .to(".hamburger-menu span", 0.6, {
      delay: -1,
      scaleX: 0,
      transformOrigin: "50% 0%",
      ease: "expo.inOut"
    })
    .to("#Path_1", 0.4, {
      delay: -0.6,
      css: {
        strokeDashoffset: 10,
        strokeDasharray: 5
      }
    })
    .to("#Path_2", 0.4, {
      delay: -0.6,
      css: {
        strokeDashoffset: 10,
        strokeDasharray: 20
      }
    })
    .to("#Line_1", 0.4, {
      delay: -0.6,
      css: {
        strokeDashoffset: 40,
        strokeDasharray: 18
      }
    })
    .to("#circle", 0.6, {
      delay: -0.8,
      css: {
        strokeDashoffset: 0
      },
      ease: "expo.inOut"
    })
    .to(".hamburger-menu-close", 0.6, {
      delay: -0.8,
      css: { display: "block" }
    })
    .fromTo(
      "nav .nav-label, nav .nav-links li, nav .nav-info",
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.035
      },
      "-=0.75"
    );
};

export const closeMenu = () => {
  tl.clear();
  tl.to(".App", 0.82, {
    y: 0,
    ease: "expo.inOut"
  })
    .to("#circle", 0.6, {
      delay: -0.6,
      css: {
        strokeDashoffset: -193,
        strokeDasharray: 227
      }
    })
    .to("#Path_1", 0.4, {
      delay: -0.6,
      css: {
        strokeDashoffset: 10,
        strokeDasharray: 10
      }
    })
    .to("#Path_2", 0.4, {
      delay: -0.6,
      css: {
        strokeDashoffset: 10,
        strokeDasharray: 10
      }
    })
    .to("#Line_1", 0.4, {
      delay: -0.6,
      css: {
        strokeDashoffset: 40,
        strokeDasharray: 40
      }
    })
    .to(".hamburger-menu span", 0.6, {
      delay: -0.6,
      scaleX: 1,
      transformOrigin: "50% 0%",
      ease: "expo.inOut"
    })
    .to(".hamburger-menu-close", 0, {
      delay: -0.1,
      css: { display: "none" }
    })
    .to(
      "nav",
      0.45,
      {
        autoAlpha: 0,
        y: -18,
        ease: "power3.out"
      },
      "-=0.5"
    )
    .to("body", 0, { css: { overflowX: "hidden", overflowY: "visible" } })
    .to("nav", 0, {
      css: { display: "none", transform: "translateY(0)" }
    });
};
