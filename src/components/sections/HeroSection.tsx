import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_DATA, HERO_SLIDES } from '../../data/site';

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const nextSlide = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prevSlide = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || isHoveredOrFocused) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      }
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, isHoveredOrFocused, totalSlides]);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header id="top" className="hero" data-scene-id="hero-hospital-overview">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container">
        <div className="hero-inner">
          <div>
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>{HERO_DATA.badge}</span>
            </div>

            <h1 className="hero-title">{HERO_DATA.headline}</h1>
            <p className="hero-desc">{HERO_DATA.description}</p>

            <div className="hero-actions">
              <a
                href={HERO_DATA.primaryCta.href}
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(HERO_DATA.primaryCta.href);
                }}
              >
                <span>{HERO_DATA.primaryCta.label}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                href={HERO_DATA.secondaryCta.href}
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(HERO_DATA.secondaryCta.href);
                }}
              >
                {HERO_DATA.secondaryCta.label}
              </a>
            </div>

            <ul className="hero-points">
              {HERO_DATA.highlights.map((item) => (
                <li key={item} className="hero-point">
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hero-carousel"
            onMouseEnter={() => setIsHoveredOrFocused(true)}
            onMouseLeave={() => setIsHoveredOrFocused(false)}
            onFocus={() => setIsHoveredOrFocused(true)}
            onBlur={() => setIsHoveredOrFocused(false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') nextSlide();
              if (e.key === 'ArrowLeft') prevSlide();
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (diff > 40) nextSlide();
              if (diff < -40) prevSlide();
              touchStartX.current = null;
            }}
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Nextosis products"
          >
            <div className="mock-window">
              <div className="mock-bar">
                <div className="mock-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mock-url">{currentSlide.url}</div>
              </div>

              <div className="carousel-track" aria-live="polite">
                <figure
                  className="carousel-slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${activeIndex + 1} of ${totalSlides}: ${currentSlide.title}`}
                >
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.alt}
                    width={currentSlide.width}
                    height={currentSlide.height}
                    className="mock-slide-img"
                  />
                </figure>
              </div>
            </div>

            <div className="carousel-meta-bar">
              <div className="carousel-caption-block">
                <div className="mock-slide-title">{currentSlide.title}</div>
                <div className="mock-slide-caption">{currentSlide.caption}</div>
              </div>

              <div className="carousel-controls">
                <button
                  type="button"
                  className="carousel-arrow"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Play the slides' : 'Pause the slides'}
                  aria-pressed={isPaused}
                >
                  {isPaused ? <Play size={14} /> : <Pause size={14} />}
                </button>
                <button
                  type="button"
                  className="carousel-arrow"
                  onClick={prevSlide}
                  aria-label="Previous product"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow"
                  onClick={nextSlide}
                  aria-label="Next product"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <div className="carousel-bottom-row">
              <div className="carousel-dots" role="tablist" aria-label="Slide selector">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => goTo(idx)}
                    aria-label={`Show ${slide.title}`}
                    aria-selected={idx === activeIndex}
                  />
                ))}
              </div>
              <p className="hero-sample-note">{HERO_DATA.carouselCaption}</p>
            </div>
          </div>
        </div>

        <div className="hero-strip">
          <span className="hero-strip-label">{HERO_DATA.stripEyebrow}</span>
          <div className="hero-strip-pills">
            {HERO_DATA.stripProducts.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hero-strip-pill"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
