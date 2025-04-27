import { HTMLElementProps } from '@chrisofnormandy/confects/types';
import { ContentManager } from 'lib/managed';
import { MenuProps } from 'lib/menus';
import { Context, createContext, useContext, useEffect, useRef } from 'react';
import './styles/menu-provider.scss';

let MENU_MANAGER_CONTEXT: Context<ContentManager<MenuProps>> | undefined;

export function MenuProvider(
    {
        children
    }: HTMLElementProps
) {
    const contentManager = useRef(new ContentManager<MenuProps>('menus')).current;

    useEffect(() => {
        MENU_MANAGER_CONTEXT = createContext(contentManager);
    }, []);

    return <>
        {
            MENU_MANAGER_CONTEXT
                ? <MENU_MANAGER_CONTEXT.Provider
                    value={contentManager}
                >
                    {children}
                </MENU_MANAGER_CONTEXT.Provider>
                : children
        }

        <contentManager.Render
            {...{} as MenuProps}
        />
    </>;
}

export function useMenus() {
    if (!MENU_MANAGER_CONTEXT)
        throw new Error('You must use MenuProvider to define the menu manager context.');

    const contentManager = useContext(MENU_MANAGER_CONTEXT);
    if (!contentManager)
        throw new Error('Managed content must be used within a Provider');

    return contentManager;
}