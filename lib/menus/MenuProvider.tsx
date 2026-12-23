import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import { use, useMemo, useState } from 'react';
import { MenuChildContext, MenuContext, type IMenuChildContext, type IMenuContext } from './MenuContext';

export function MenuProvider({ children }: Readonly<HtmlElementProps<'div'>>) {
    const [menus, setMenus] = useState(() => new Map<string, IMenuChildContext>());

    const context = useMemo<IMenuContext>(
        () => ({
            close: (menu) =>
                setMenus((existing) => {
                    const copy = new Map(existing);
                    if (copy.delete(menu.id)) return copy;

                    return existing;
                }),
            list: () => Array.from(menus),
            open: (menu) =>
                setMenus((existing) => {
                    const copy = new Map(existing);
                    copy.set(menu.id, menu);
                    return copy;
                })
        }),
        [menus]
    );

    return (
        <MenuContext value={context}>
            {children}
        </MenuContext>
    );
}

export function useMenus() {
    return use(MenuContext)
}

export function useMenu() {
    return use(MenuChildContext)
}