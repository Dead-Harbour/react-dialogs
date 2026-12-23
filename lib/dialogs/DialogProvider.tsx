import { DialogChildContext, DialogContext, type IDialogChildContext, type IDialogContext } from '>dialogs/DialogContext';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import { use, useMemo, useState } from 'react';

export function DialogProvider({ children }: Readonly<HtmlElementProps<'div'>>) {
    const [dialogs, setDialogs] = useState(() => new Map<string, IDialogChildContext>());

    const context = useMemo<IDialogContext>(
        () => ({
            close: (dialog) =>
                setDialogs((existing) => {
                    const copy = new Map(existing);
                    if (copy.delete(dialog.id)) return copy;

                    return existing;
                }),
            list: () => Array.from(dialogs),
            open: (dialog) => {
                setDialogs((existing) => {
                    const copy = new Map(existing);
                    copy.set(dialog.id, dialog);
                    return copy;
                });
            }
        }),
        [dialogs]
    );

    return (
        <DialogContext value={context}>
            {children}
        </DialogContext>
    );
}

export function useDialogs() {
    return use(DialogContext);
}

export function useDialog() {
    return use(DialogChildContext);
}
