// hooks/useInteractivity.ts
import { useEffect, useRef, useState, useCallback } from "react";

export const useInteractivity = (): void => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [hasCountersRun, setHasCountersRun] = useState<boolean>(false);
  const slideIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const totalSteps: number = 3;

  // Sticky Header & Active Link Highlighting
  useEffect(() => {
    const header = document.querySelector(".main-header") as HTMLElement | null;
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll("section[id]");

    const handleScroll = (): void => {
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      }

      let currentSectionId: string = "";
      sections.forEach((section) => {
        const sectionElement = section as HTMLElement;
        const sectionTop = sectionElement.offsetTop - 120;
        const sectionHeight = sectionElement.offsetHeight;
        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          currentSectionId = section.getAttribute("id") || "";
        }
      });

      navItems.forEach((item) => {
        item.classList.remove("active");
        if (item.getAttribute("href") === `#${currentSectionId}`) {
          item.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile Navigation
  useEffect(() => {
    const hamburger = document.getElementById(
      "hamburger-toggle",
    ) as HTMLElement | null;
    const closeBtn = document.getElementById(
      "close-mobile-nav",
    ) as HTMLElement | null;
    const overlay = document.getElementById(
      "mobile-nav-overlay",
    ) as HTMLElement | null;
    const mobileLinks = document.querySelectorAll(".mobile-nav-item");

    const toggleMenu = (): void => {
      if (overlay) {
        overlay.classList.toggle("open");
        document.body.style.overflow = overlay.classList.contains("open")
          ? "hidden"
          : "";
      }
    };

    if (hamburger) hamburger.addEventListener("click", toggleMenu);
    if (closeBtn) closeBtn.addEventListener("click", toggleMenu);

    mobileLinks.forEach((link) => {
      link.addEventListener("click", toggleMenu);
    });

    return () => {
      if (hamburger) hamburger.removeEventListener("click", toggleMenu);
      if (closeBtn) closeBtn.removeEventListener("click", toggleMenu);
    };
  }, []);

  // Hero Slider
  const showSlide = useCallback(
    (
      index: number,
      slides: NodeListOf<Element>,
      indicators?: NodeListOf<Element>,
    ): void => {
      if (!slides.length) return;
      slides.forEach((slide) => slide.classList.remove("active"));
      if (indicators)
        indicators.forEach((ind) => ind.classList.remove("active"));

      const newIndex = (index + slides.length) % slides.length;
      setCurrentSlideIndex(newIndex);
      slides[newIndex].classList.add("active");
      if (indicators) indicators[newIndex].classList.add("active");
    },
    [],
  );

  const nextSlide = useCallback(
    (slides: NodeListOf<Element>, indicators?: NodeListOf<Element>): void => {
      showSlide(currentSlideIndex + 1, slides, indicators);
    },
    [currentSlideIndex, showSlide],
  );

  useEffect(() => {
    const slides = document.querySelectorAll(".hero-slider .slide");
    const indicators = document.querySelectorAll(
      ".slider-indicators .indicator",
    );

    if (!slides.length) return;

    const startSlideShow = (): void => {
      if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
      slideIntervalRef.current = setInterval(() => {
        nextSlide(slides, indicators);
      }, 5500);
    };

    startSlideShow();

    const handleVisibilityChange = (): void => {
      if (document.hidden) {
        if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
      } else {
        startSlideShow();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [nextSlide]);

  // Performance Counters
  useEffect(() => {
    const countersSection = document.getElementById("counters-grid");
    const counters = document.querySelectorAll(".counter-number");

    if (!countersSection || hasCountersRun) return;

    const animateCounter = (counter: Element): void => {
      const element = counter as HTMLElement;
      const target = parseFloat(element.getAttribute("data-target") || "0");
      const suffix = element.getAttribute("data-suffix") || "";
      const prefix = element.getAttribute("data-prefix") || "";
      let count: number = 0;
      const duration: number = parseInt(
        element.getAttribute("data-duration") || "2500",
      );
      const frameRate: number = 1000 / 60;
      const totalFrames: number = Math.round(duration / frameRate);
      const increment: number = target / totalFrames;
      let currentFrame: number = 0;

      const updateCount = (): void => {
        currentFrame++;
        count += increment;
        if (currentFrame < totalFrames) {
          if (target % 1 === 0) {
            element.textContent =
              prefix + Math.floor(count).toLocaleString() + suffix;
          } else {
            element.textContent = prefix + count.toFixed(1) + suffix;
          }
          requestAnimationFrame(updateCount);
        } else {
          element.textContent = prefix + target.toLocaleString() + suffix;
        }
      };

      updateCount();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasCountersRun) {
            counters.forEach((counter) => animateCounter(counter));
            setHasCountersRun(true);
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(countersSection);
    return () => observer.disconnect();
  }, [hasCountersRun]);

  // About Us Tabs
  useEffect(() => {
    const tabButtons = document.querySelectorAll(".imperative-tab-btn");
    const panels = document.querySelectorAll(".imperative-panel");

    const handleTabClick = (btn: Element): void => {
      const targetId = btn.getAttribute("data-target");
      tabButtons.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => {
        p.classList.remove("active");
        (p as HTMLElement).style.display = "none";
      });
      btn.classList.add("active");
      const activePanel = document.getElementById(targetId || "");
      if (activePanel) {
        activePanel.style.display = "block";
        setTimeout(() => activePanel.classList.add("active"), 50);
      }
    };

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => handleTabClick(btn));
    });

    return () => {
      tabButtons.forEach((btn) => {
        btn.removeEventListener("click", () => handleTabClick(btn));
      });
    };
  }, []);

  // Services Accordion
  useEffect(() => {
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    const activeItem = document.querySelector(".accordion-item.active");
    if (activeItem) {
      const collapse = activeItem.querySelector(
        ".accordion-collapse",
      ) as HTMLElement | null;
      if (collapse) collapse.style.maxHeight = collapse.scrollHeight + "px";
    }

    accordionHeaders.forEach((header) => {
      const handleClick = (): void => {
        const currentItem = header.parentElement as HTMLElement;
        const currentCollapse = currentItem.querySelector(
          ".accordion-collapse",
        ) as HTMLElement | null;
        const isActive = currentItem.classList.contains("active");

        document.querySelectorAll(".accordion-item").forEach((item) => {
          item.classList.remove("active");
          const collapse = item.querySelector(
            ".accordion-collapse",
          ) as HTMLElement | null;
          if (collapse) collapse.style.maxHeight = "";
        });

        if (!isActive) {
          currentItem.classList.add("active");
          if (currentCollapse) {
            currentCollapse.style.maxHeight =
              currentCollapse.scrollHeight + "px";
          }
        }
      };
      header.addEventListener("click", handleClick);
    });

    return () => {
      accordionHeaders.forEach((header) => {
        header.removeEventListener("click", () => {});
      });
    };
  }, []);

  // Portfolio Tabs with Theme Shift
  useEffect(() => {
    const portfolioSection = document.getElementById("portfolio");
    const logoMain = document.getElementById(
      "logo-main",
    ) as HTMLImageElement | null;

    const setPortfolioTab = (tabIndex: number): void => {
      const tabBtns = document.querySelectorAll(".portfolio-tab-btn");
      const panels = document.querySelectorAll(".portfolio-panel");

      if (tabIndex < 0 || tabIndex >= tabBtns.length) return;

      tabBtns.forEach((btn) => btn.classList.remove("active"));
      panels.forEach((panel) => {
        panel.classList.remove("active");
        (panel as HTMLElement).style.display = "none";
      });

      tabBtns[tabIndex].classList.add("active");
      (panels[tabIndex] as HTMLElement).style.display = "block";

      setTimeout(() => panels[tabIndex].classList.add("active"), 50);

      if (tabIndex === 3) {
        if (portfolioSection)
          portfolioSection.classList.add("theme-shift-gold");
        if (logoMain) logoMain.src = "assets/logo1.png";
      } else {
        if (portfolioSection)
          portfolioSection.classList.remove("theme-shift-gold");
        if (logoMain) logoMain.src = "assets/logo2.png";
      }
    };

    (window as any).setPortfolioTab = setPortfolioTab;
    return () => {
      delete (window as any).setPortfolioTab;
    };
  }, []);

  // RFP Form
  const validateStep = useCallback((step: number): boolean => {
    let isValid: boolean = true;

    if (step === 1) {
      const legalField = document.getElementById(
        "legal-identity",
      ) as HTMLInputElement | null;
      const marketField = document.getElementById(
        "operating-market",
      ) as HTMLSelectElement | null;

      if (legalField && !legalField.value.trim()) {
        legalField.parentElement?.classList.add("has-error");
        isValid = false;
      } else if (legalField) {
        legalField.parentElement?.classList.remove("has-error");
      }

      if (marketField && !marketField.value) {
        marketField.parentElement?.classList.add("has-error");
        isValid = false;
      } else if (marketField) {
        marketField.parentElement?.classList.remove("has-error");
      }
    }

    return isValid;
  }, []);

  const goToStep = useCallback(
    (targetStep: number): void => {
      if (targetStep < 1 || targetStep > totalSteps) return;

      const currentPanel = document.getElementById(`form-step-${activeStep}`);
      const nextPanel = document.getElementById(`form-step-${targetStep}`);

      if (currentPanel && nextPanel) {
        currentPanel.classList.remove("active");
        setTimeout(() => {
          currentPanel.style.display = "none";
          nextPanel.style.display = "block";
          setTimeout(() => nextPanel.classList.add("active"), 50);
        }, 250);
      }

      const currentIndicator = document.getElementById(
        `step-ind-${activeStep}`,
      );
      const nextIndicator = document.getElementById(`step-ind-${targetStep}`);
      const connectingLine = document.getElementById(
        `step-line-${Math.min(activeStep, targetStep)}`,
      );

      if (targetStep > activeStep) {
        if (currentIndicator) {
          currentIndicator.classList.remove("active");
          currentIndicator.classList.add("completed");
        }
        if (nextIndicator) nextIndicator.classList.add("active");
        if (connectingLine) connectingLine.classList.add("completed");
      } else {
        if (currentIndicator) currentIndicator.classList.remove("active");
        if (nextIndicator) {
          nextIndicator.classList.remove("completed");
          nextIndicator.classList.add("active");
        }
        if (connectingLine) connectingLine.classList.remove("completed");
      }

      setActiveStep(targetStep);
    },
    [activeStep],
  );

  const nextStep = useCallback(
    (stepNum: number): void => {
      if (validateStep(stepNum)) {
        goToStep(stepNum + 1);
      }
    },
    [validateStep, goToStep],
  );

  const prevStep = useCallback(
    (stepNum: number): void => {
      goToStep(stepNum - 1);
    },
    [goToStep],
  );

  const resetRfpForm = useCallback((): void => {
    const form = document.getElementById(
      "rfp-step-form",
    ) as HTMLFormElement | null;
    const successPanel = document.getElementById("rfp-success-panel");
    const submitBtn = document.getElementById(
      "submit-rfp-btn",
    ) as HTMLButtonElement | null;

    if (form) form.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        'Submit Formal Request for Quote <i class="fa-solid fa-paper-plane"></i>';
    }
    if (successPanel) {
      successPanel.classList.remove("active");
      successPanel.style.display = "none";
    }

    document.querySelectorAll(".step-indicator").forEach((ind) => {
      ind.classList.remove("active", "completed");
    });
    document.querySelectorAll(".step-line").forEach((line) => {
      line.classList.remove("completed");
    });

    const step1Ind = document.getElementById("step-ind-1");
    if (step1Ind) step1Ind.classList.add("active");

    document.querySelectorAll(".form-step-panel").forEach((panel) => {
      (panel as HTMLElement).style.display = "none";
      panel.classList.remove("active");
    });

    const step1Panel = document.getElementById("form-step-1");
    if (step1Panel) {
      step1Panel.style.display = "block";
      step1Panel.classList.add("active");
    }

    setActiveStep(1);
  }, []);

  useEffect(() => {
    const form = document.getElementById(
      "rfp-step-form",
    ) as HTMLFormElement | null;
    const submitBtn = document.getElementById(
      "submit-rfp-btn",
    ) as HTMLButtonElement | null;

    if (!form) return;

    const handleSubmit = (e: Event): void => {
      e.preventDefault();

      const volumeField = document.getElementById(
        "commodity-volume",
      ) as HTMLInputElement | null;
      const incotermsField = document.getElementById(
        "incoterms",
      ) as HTMLSelectElement | null;
      const corridorField = document.getElementById(
        "delivery-corridor",
      ) as HTMLSelectElement | null;

      let isValid: boolean = true;
      if (volumeField && !volumeField.value.trim()) {
        volumeField.parentElement?.classList.add("has-error");
        isValid = false;
      } else if (volumeField) {
        volumeField.parentElement?.classList.remove("has-error");
      }

      if (incotermsField && !incotermsField.value) {
        incotermsField.parentElement?.classList.add("has-error");
        isValid = false;
      } else if (incotermsField) {
        incotermsField.parentElement?.classList.remove("has-error");
      }

      if (corridorField && !corridorField.value) {
        corridorField.parentElement?.classList.add("has-error");
        isValid = false;
      } else if (corridorField) {
        corridorField.parentElement?.classList.remove("has-error");
      }

      if (!isValid) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML =
          'Verifying Protocol Compliance <i class="fa-solid fa-spinner animate-spin"></i>';
      }

      setTimeout(() => {
        const legalIdentity = (
          document.getElementById("legal-identity") as HTMLInputElement
        )?.value;
        const operatingMarket = (
          document.getElementById("operating-market") as HTMLSelectElement
        )?.value;
        const serviceStream = (
          form.elements.namedItem("service_stream") as RadioNodeList
        )?.value;
        const corridor = (
          document.getElementById("delivery-corridor") as HTMLSelectElement
        )?.value;

        const randomCode = Math.floor(10000 + Math.random() * 90000);
        const currentYear = new Date().getFullYear();
        const txId = `OTH-${randomCode}-${currentYear}`;

        const successTxId = document.getElementById("success-tx-id");
        const succLegal = document.getElementById("succ-legal");
        const succStream = document.getElementById("succ-stream");
        const succCorridor = document.getElementById("succ-corridor");
        const successPanel = document.getElementById("rfp-success-panel");

        if (successTxId) successTxId.textContent = txId;
        if (succLegal) succLegal.textContent = legalIdentity;
        if (succStream)
          succStream.textContent = serviceStream + ` (${operatingMarket})`;
        if (succCorridor) succCorridor.textContent = corridor;

        const step3Ind = document.getElementById("step-ind-3");
        if (step3Ind) {
          step3Ind.classList.remove("active");
          step3Ind.classList.add("completed");
        }

        if (form) form.style.display = "none";
        if (successPanel) {
          successPanel.style.display = "block";
          setTimeout(() => successPanel.classList.add("active"), 50);
        }

        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 1500);
    };

    form.addEventListener("submit", handleSubmit);
    (window as any).resetRfpForm = resetRfpForm;
    (window as any).nextStep = nextStep;
    (window as any).prevStep = prevStep;

    return () => {
      form.removeEventListener("submit", handleSubmit);
      delete (window as any).resetRfpForm;
      delete (window as any).nextStep;
      delete (window as any).prevStep;
    };
  }, [nextStep, prevStep, resetRfpForm]);

  // Scroll Animations
  useEffect(() => {
    const scrollItems = document.querySelectorAll(".animate-scroll");
    if (!scrollItems.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    scrollItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
};
