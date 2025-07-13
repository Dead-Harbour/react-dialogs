import './styles/menu.scss';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { Heading } from '@syren-dev-tech/confects/decorations';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { MenuContent, MenuItem } from 'lib/menus';
import { ReactNode, useEffect, useRef } from 'react';
import { themes } from '@syren-dev-tech/confetti/themes';

export type MenuPlace = 'top' | 'bottom' | 'left' | 'right';

export type IMenuProps = {
    heading?: ReactNode
    place?: MenuPlace
    position?: DOMRect
    wrapper?: HTML_DivProps
} & IManagedContentProps
    & HTML_DivProps

export type MenuProps = {
    menuContent: MenuContent[]
} & IMenuProps

function getPosition(elem: HTMLDivElement, place?: MenuPlace, position?: DOMRect) {
    let pos = {
        x: 0,
        y: 0
    };

    if (position) {
        pos = {
            x: position.left,
            y: position.top
        };

        if (place === 'bottom')
            pos.y = position.bottom;
        else if (place === 'right')
            pos.x = position.right;
    }

    const bounds = elem.getBoundingClientRect();

    if (place === 'top')
        pos.y -= bounds.height;
    else if (place === 'left')
        pos.x -= bounds.width;

    return pos;
}

const MENU_OFFSET = 10;

export function Menu(
    {
        className,
        heading,
        menuContent,
        place,
        position,
        wrapper,
        ...props
    }: MenuProps
) {

    const wrapperRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuRef.current || !wrapperRef.current)
            return;

        const pos = getPosition(menuRef.current, place, position);

        wrapperRef.current.style.left = `${pos.x - MENU_OFFSET}px`;
        wrapperRef.current.style.top = `${pos.y - MENU_OFFSET}px`;
    }, [
        position,
        menuRef,
        wrapperRef
    ]);

    return <div
        {...wrapper}
        className={getClassName('menu-wrapper', wrapper?.className)}
        ref={wrapperRef}
    >
        <div
            className={getClassName('menu', className, themes.getBasicStyling('body'))}
            {...props}
            ref={menuRef}
        >
            <Heading>
                {heading}
            </Heading>

            {
                menuContent.map((content, c) => {
                    return <MenuItem
                        key={c}
                        menuContent={content}
                    />;
                })
            }
        </div>
    </div>;
}