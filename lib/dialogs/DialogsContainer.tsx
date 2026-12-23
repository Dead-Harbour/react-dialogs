import { DialogChildContext } from ">dialogs/DialogContext";
import { useDialogs } from ">dialogs/DialogProvider"

export function DialogsContainer() {
    const { list } = useDialogs();

    return <>
        {list().map(([key, dialog]) => (
            <DialogChildContext value={dialog} key={key}>
                <dialog.Element key={key} />
            </DialogChildContext>
        ))}
    </>
}