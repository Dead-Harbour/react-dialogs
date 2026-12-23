import { MenuChildContext } from ">menus/MenuContext";
import { useMenus } from ">menus/MenuProvider";

export function DialogsContainer() {
    const { list } = useMenus();

    return <>
        {
            list().map(([key, menu]) => (
                <MenuChildContext value={menu} key={key}>
                    <menu.Element key={key} />
                </MenuChildContext>
            ))
        }
    </>
}