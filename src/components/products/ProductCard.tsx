import { useRef, type PointerEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProductItem } from '../../types/sections';
import { PRODUCT_PREVIEW_MAP } from '../../data/redesign';
import { DynamicIcon } from '../common/DynamicIcon';

interface ProductCardProps {
  product: ProductItem;
  featured?: boolean;
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const meta = PRODUCT_PREVIEW_MAP[product.id] ?? {
    tone: 'teal' as const,
    image: '/img/hero/home.webp',
    alt: `${product.name} preview (sample data)`,
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-py * 4.5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(px * 4.5).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      ref={cardRef}
      id={product.id}
      className={`saas-product-card saas-product-card--${meta.tone} ${featured ? 'is-featured' : 'is-compact'}`}
      data-product-category={product.category}
      data-scene-id={product.sceneHook?.sceneId}
      data-camera-anchor={product.sceneHook?.cameraAnchor}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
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
