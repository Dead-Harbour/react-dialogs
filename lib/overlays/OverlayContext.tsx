import type { HtmlElementProps } from "@dead-harbour/react-elements/types";
import type { ThemeOptions } from "@dead-harbour/scss-rigging/themes";
import { createContext, type ComponentType } from "react";

export interface IOverlay {
    id: string;
    position?: {
        top?: string | number;
        right?: string | number;
        bottom?: string | number;
        left?: string | number;
    };
    props: HtmlElementProps<'div'>;
    theme?: ThemeOptions;
    zIndex?: number;
}

export interface IOverlayChildContext extends IOverlay {
    Element: ComponentType<HtmlElementProps<'div'>>;
}

export interface IOverlayContext {
    close: (overlay: IOverlayChildContext) => void;
    open: (overlay: IOverlayChildContext) => void;
    list: () => [string, IOverlayChildContext][];
}

export const OverlayContext = createContext<IOverlayContext>({} as IOverlayContext);
export const OverlayChildContext = createContext<IOverlayChildContext>({} as IOverlayChildContext);
