import type { ProductItem } from '../../types/sections';
import { DynamicIcon } from '../common/DynamicIcon';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const iconBoxMod =
    product.accentColor === 'orange'
      ? 'icon-box--orange'
      : product.accentColor === 'green'
        ? 'icon-box--green'
        : '';

  return (
    <article
      id={product.id}
      className="card product-card"
      data-product-category={product.category}
      data-scene-id={product.sceneHook?.sceneId}
      data-camera-anchor={product.sceneHook?.cameraAnchor}
    >
      <div className="product-card-head">
        <div className={`icon-box ${iconBoxMod}`.trim()}>
          <DynamicIcon name={product.iconName} size={22} />
        </div>
        <h3>{product.name}</h3>
      </div>

      <p className="product-card-desc">{product.description}</p>

      <div className="product-card-tags">
        {product.tags.map((tag) => (
          <span key={tag} className="pill">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
