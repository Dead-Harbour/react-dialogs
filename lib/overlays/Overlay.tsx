import { useOverlay } from '>overlays/OverlayProvider';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import { getClassName } from '@dead-harbour/shipshape/props';

export interface OverlayProps extends HtmlElementProps<'div'> {}

export function Overlay({ children, className, ...props }: Readonly<OverlayProps>) {
    const overlay = useOverlay();

    const positionStyle = overlay.position
        ? {
              top: overlay.position.top,
              right: overlay.position.right,
              bottom: overlay.position.bottom,
              left: overlay.position.left,
              position: 'fixed' as const,
              zIndex: overlay.zIndex ?? 1000
          }
        : {};

    return (
        <div
            className={getClassName('overlay', className, overlay.theme?.toClassName?.())}
            style={{ ...positionStyle, ...props.style }}
            id={overlay.id}
            {...props}
            onClick={(e) => {
                e.stopPropagation();
                props.onClick?.(e);
            }}
        >
            {children}
        </div>
    );
}
