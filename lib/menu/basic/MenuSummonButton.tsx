import { Button, ButtonProps } from '@syren-dev-tech/confects/buttons';
import { memo } from 'react';
import { Menu, MenuBuilder, MenuProps, useMenus } from 'lib/menus';

interface extMenuSummonButtonProps {
    builder: MenuBuilder
    place?: 'top' | 'bottom' | 'left' | 'right'
}

export type MenuSummonButtonProps = ButtonProps & extMenuSummonButtonProps

export function MenuSummonButton(
    {
        builder,
        place,
        ...props
    }: MenuSummonButtonProps
) {
    const menus = useMenus();

    return <Button
        {...props}
        onClick={(e) => {
            builder.attach(e.currentTarget);

            const menuProps = builder.getProps();

            const MenuMemo = (p: MenuProps) => <Menu
                place={place}
                {...menuProps}
                {...p}
            />;

            menus.add(menuProps.id, memo(MenuMemo)).open();
        }}
    />;
}