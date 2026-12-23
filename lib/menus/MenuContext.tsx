import type { HtmlElementProps } from "@dead-harbour/react-elements/types";
import type { ThemeOptions } from "@dead-harbour/scss-rigging/themes";
import { createContext, type ComponentType } from "react";

export interface IMenuOption {
    action?: () => boolean
    icon?: string
    id: string
    options?: IMenuOption[]
    text?: string
    theme?: ThemeOptions
}

export const DEFAULT_MENU_OPTION: Partial<IMenuOption> = {
    text: 'Option',
    icon: undefined,
    action: undefined,
    options: undefined,
    theme: undefined,
};

export interface IMenu {
    id: string;
    options: IMenuOption[];
}

export interface IMenuChildContext extends IMenu {
    Element: ComponentType<HtmlElementProps<'menu'>>;
}

export interface IMenuContext {
    close: (menu: IMenuChildContext) => void;
    open: (menu: IMenuChildContext) => void;
    list: () => [string, IMenuChildContext][];
}

export const MenuContext = createContext<IMenuContext>({} as IMenuContext);
export const MenuChildContext = createContext<IMenuChildContext>({} as IMenuChildContext);

/**
 * Helper function to merge partial menu option with defaults
 */
export function mergeMenuOptionDefaults(partial: Partial<IMenuOption>): IMenuOption {
    return {
        id: partial.id ?? '',
        text: partial.text ?? DEFAULT_MENU_OPTION.text,
        icon: partial.icon,
        action: partial.action,
        options: partial.options,
        theme: partial.theme,
    };
}