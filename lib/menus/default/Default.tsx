import { useMenu, useMenus } from ">menus/MenuProvider";
import { Button } from "@dead-harbour/react-elements/buttons";
import type { HtmlElementProps } from "@dead-harbour/react-elements/types";

export interface MenuProps extends HtmlElementProps<'menu'> { }

export function Menu() {
    const menu = useMenu();
    const menus = useMenus();

    return (
        <menu>
            {
                menu.options.map((opt) => {
                    return <option key={opt.id} value={opt.id}>
                        <Button onClick={() => {
                            opt.action?.();
                            menus.close(menu);
                        }}>
                            {opt.text}
                        </Button>
                    </option>
                })
            }
        </menu>
    )
}