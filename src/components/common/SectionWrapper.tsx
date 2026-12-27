import type { SectionWrapperProps } from '../../types/sections';

/**
 * Reusable section wrapper keeping content separate from presentation
 * and exposing optional Phase-2 hooks for 3D canvases / ScrollTrigger.
 */
export function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  variant = 'default',
  className = '',
  headerAction,
  sceneSlot,
  sceneHook,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`section ${variant === 'soft' ? 'section--soft' : ''} ${className}`.trim()}
      data-scene-id={sceneHook?.sceneId}
      data-camera-anchor={sceneHook?.cameraAnchor}
    >
      {sceneSlot}
      <div className="container">
        {(eyebrow || title || subtitle || headerAction) && (
          <div className="section-header">
            <div className="section-header-main">
              {eyebrow && <span className="eyebrow">{eyebrow}</span>}
              {title && <h2 className="section-title">{title}</h2>}
              {subtitle && <p className="section-subtitle">{subtitle}</p>}
            </div>
            {headerAction && <div>{headerAction}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
