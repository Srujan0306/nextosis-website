import { ArrowRight } from 'lucide-react';
import { PRODUCTS_HEADER, PRODUCTS_LIST } from '../../data/products';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ProductCard } from '../products/ProductCard';

interface ProductsSectionProps {
  onRequestBrochure: () => void;
}

export function ProductsSection({ onRequestBrochure }: ProductsSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.06);

  return (
    <section
      id="projects"
      ref={ref}
      className={`section section--soft saas-products-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="products-showcase"
    >
      <div className="container">
        <div className="saas-section-head">
          <div className="saas-section-head-main">
            <span className="saas-eyebrow">PRODUCT ECOSYSTEM</span>
            <h2 className="saas-section-title">
              Every Hospital Workflow. One Connected Platform.
            </h2>
            <p className="saas-section-subtitle">{PRODUCTS_HEADER.subtitle}</p>
          </div>

          <a
            href="#contact"
            className="saas-brochure-link"
            data-request-brochure
            onClick={(e) => {
              e.preventDefault();
              onRequestBrochure();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>{PRODUCTS_HEADER.brochureCta}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="saas-products-grid">
          {PRODUCTS_LIST.map((product, idx) => (
            <div
              key={product.id}
              className="saas-stagger-item"
              style={{ ['--stagger' as string]: `${Math.min(idx, 5) * 60}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
