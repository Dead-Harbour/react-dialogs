import { OverlayChildContext, OverlayContext, type IOverlayChildContext, type IOverlayContext } from '>overlays/OverlayContext';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import { use, useMemo, useState } from 'react';

export function OverlayProvider({ children }: Readonly<HtmlElementProps<'div'>>) {
    const [overlays, setOverlays] = useState(() => new Map<string, IOverlayChildContext>());

    const context = useMemo<IOverlayContext>(
        () => ({
            close: (overlay) =>
                setOverlays((existing) => {
                    const copy = new Map(existing);
                    if (copy.delete(overlay.id)) return copy;

                    return existing;
                }),
            list: () => Array.from(overlays),
            open: (overlay) =>
                setOverlays((existing) => {
                    const copy = new Map(existing);
                    copy.set(overlay.id, overlay);
                    return copy;
                })
        }),
        [overlays]
    );

    return (
        <OverlayContext value={context}>
            {children}
        </OverlayContext>
    );
}

export function useOverlays() {
    return use(OverlayContext)
}

export function useOverlay() {
    return use(OverlayChildContext)
}
