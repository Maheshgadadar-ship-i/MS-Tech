import { useState, useEffect } from 'react';
import { bannerSlides } from '../data';

export default function HeroBanner() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % bannerSlides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const slide = bannerSlides[currentSlide];

    return (
        <section className="hero-banner" style={{ background: slide.gradient }}>
            <div className="hero-bg-shapes">
                <div className="hero-shape hero-shape-1"></div>
                <div className="hero-shape hero-shape-2"></div>
                <div className="hero-shape hero-shape-3"></div>
            </div>

            <div className="hero-content">
                <span className="hero-emoji">{slide.emoji}</span>
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <div className="hero-cta-row">
                    <a href="#products" className="hero-cta-btn primary">
                        Shop Now <span>→</span>
                    </a>
                    <a href="#categories" className="hero-cta-btn secondary">
                        Browse Categories
                    </a>
                </div>
            </div>

            <div className="hero-dots">
                {bannerSlides.map((_, i) => (
                    <button
                        key={i}
                        className={`hero-dot ${i === currentSlide ? "active" : ""}`}
                        onClick={() => setCurrentSlide(i)}
                    />
                ))}
            </div>
        </section>
    );
}
