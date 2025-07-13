import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { Menu, MenuBuilder, MenuProps, useMenus } from 'lib/menus';
import { memo, useEffect, useRef, useState } from 'react';

export type ExpandingMenuProps = {
    builder: MenuBuilder
} & HTML_DivProps

export function ExpandingMenu(
    {
        builder,
        ...props
    }: ExpandingMenuProps
) {

    const [inMenu, isInMenu] = useState(false);
    const [inTrigger, isInTrigger] = useState(false);

    const menus = useMenus();
    const ref = useRef<HTMLDivElement>(null);

    const closeMenu = () => {
        const menu = menus.get(builder.id);
        if (menu)
            menu.close();
    };

    const openMenu = () => {
        if (!ref.current)
            return;

        const menu = menus.get(builder.id);
        if (menu)
            console.debug('Already open');
        else {
            builder.attach(ref.current);
            const menuProps = builder.getProps();

            const MenuMemo = (p: MenuProps) => <Menu
                {...menuProps}
                place='bottom'
                {...p}
                wrapper={
                    {
                        onMouseEnter: () => isInMenu(true),
                        onMouseLeave: () => isInMenu(false)
                    }
                }
            />;

            menus.add(builder.id, memo(MenuMemo)).open();
        }
    };

    useEffect(() => {
        if (inTrigger) {
            console.log('IN');

            const menu = menus.get(builder.id);

            if (!inMenu && !menu)
                openMenu();
        }
        else {
            console.log('OUT');

            if (!inMenu)
                closeMenu();
        }
    }, [inTrigger, inMenu]);

    return <div
        {...props}
        onMouseEnter={() => isInTrigger(true)}
        onMouseLeave={() => isInTrigger(false)}
        ref={ref}
    >
        EXPANDING MENU
    </div>;
}