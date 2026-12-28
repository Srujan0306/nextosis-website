import { ArrowRight } from 'lucide-react';
import type { ProductItem } from '../../types/sections';
import { PRODUCT_PREVIEW_MAP } from '../../data/redesign';
import { DynamicIcon } from '../common/DynamicIcon';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const meta = PRODUCT_PREVIEW_MAP[product.id] ?? {
    tone: 'teal' as const,
    image: '/img/hero/home.webp',
    alt: `${product.name} preview (sample data)`,
  };

  return (
    <article
      id={product.id}
      className={`saas-product-card saas-product-card--${meta.tone}`}
      data-product-category={product.category}
      data-scene-id={product.sceneHook?.sceneId}
      data-camera-anchor={product.sceneHook?.cameraAnchor}
    >
      <div className="saas-product-preview">
        <img
          src={meta.image}
          alt={meta.alt}
          width={1100}
          height={588}
          className="saas-product-img"
          loading="lazy"
        />
        <span className="saas-product-sample">Sample UI</span>
      </div>

      <div className="saas-product-body">
        <div className="saas-product-head">
          <div className={`saas-product-icon saas-tone--${meta.tone}`}>
            <DynamicIcon name={product.iconName} size={19} />
          </div>
          <h3 className="saas-product-title">{product.name}</h3>
        </div>

        <p className="saas-product-desc">{product.description}</p>

        <div className="saas-product-tags">
          {product.tags.map((tag) => (
            <span key={tag} className={`saas-product-tag saas-tag--${meta.tone}`}>
              {tag}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className={`saas-product-link saas-link--${meta.tone}`}
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span>Learn More</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
