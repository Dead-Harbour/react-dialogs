import { OverlayChildContext } from ">overlays/OverlayContext";
import { useOverlays } from ">overlays/OverlayProvider"

export function OverlaysContainer() {
    const { list } = useOverlays();

    return <>
        {list().map(([key, overlay]) => (
            <OverlayChildContext value={overlay} key={key}>
                <overlay.Element key={key} />
            </OverlayChildContext>
        ))}
    </>
}
