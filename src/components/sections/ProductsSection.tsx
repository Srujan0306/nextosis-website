import { ArrowRight } from 'lucide-react';
import {
  FEATURED_PLATFORM_CARD,
  PRODUCTS_HEADER,
  PRODUCTS_LIST,
} from '../../data/products';
import { DynamicIcon } from '../common/DynamicIcon';
import { SectionWrapper } from '../common/SectionWrapper';
import { ProductCard } from '../products/ProductCard';

interface ProductsSectionProps {
  onRequestBrochure: () => void;
}

export function ProductsSection({ onRequestBrochure }: ProductsSectionProps) {
  return (
    <SectionWrapper
      id="projects"
      eyebrow={PRODUCTS_HEADER.eyebrow}
      title={PRODUCTS_HEADER.title}
      subtitle={PRODUCTS_HEADER.subtitle}
      sceneHook={{ sceneId: 'products-showcase', cameraAnchor: 'products-grid' }}
      headerAction={
        <a
          href="#contact"
          className="btn-link"
          data-request-brochure
          onClick={(e) => {
            e.preventDefault();
            onRequestBrochure();
            document
              .querySelector('#contact')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span>{PRODUCTS_HEADER.brochureCta}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      }
    >
      <div className="featured-platform-card">
        <div className="featured-top">
          <span className="featured-badge">{FEATURED_PLATFORM_CARD.badge}</span>
          <h3>{FEATURED_PLATFORM_CARD.title}</h3>
          <p>{FEATURED_PLATFORM_CARD.description}</p>
        </div>

        <div className="deployment-grid">
          {FEATURED_PLATFORM_CARD.deployments.map((dep) => (
            <div key={dep.title} className="deployment-box">
              <div className="icon-box">
                <DynamicIcon name={dep.iconName} size={20} />
              </div>
              <div>
                <h4>{dep.title}</h4>
                <p>{dep.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="featured-pills">
          {FEATURED_PLATFORM_CARD.pills.map((pill) => (
            <span key={pill} className="pill pill--blue">
              {pill}
            </span>
          ))}
        </div>
      </div>

      <div className="grid-3">
        {PRODUCTS_LIST.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </SectionWrapper>
  );
}
