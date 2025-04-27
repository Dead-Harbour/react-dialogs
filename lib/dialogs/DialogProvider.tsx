import { HTMLElementProps } from '@chrisofnormandy/confects/types';
import { ContentManager } from 'lib/managed';
import { DialogProps } from 'lib/dialogs';
import { Context, createContext, useContext, useEffect, useRef } from 'react';
import './styles/dialog-provider.scss';

type DialogType = DialogProps;

let DIALOG_MANAGER_CONTEXT: Context<ContentManager<DialogType>> | undefined;

export function DialogProvider(
    {
        children
    }: HTMLElementProps
) {
    const contentManager = useRef(new ContentManager<DialogType>('dialogs')).current;

    useEffect(() => {
        DIALOG_MANAGER_CONTEXT = createContext(contentManager);
    }, []);

    return <>
        {
            DIALOG_MANAGER_CONTEXT
                ? <DIALOG_MANAGER_CONTEXT.Provider
                    value={contentManager}
                >
                    {children}
                </DIALOG_MANAGER_CONTEXT.Provider>
                : children
        }

        <contentManager.Render
            {...{} as DialogType}
        />
    </>;
}

export function useDialogs() {
    if (!DIALOG_MANAGER_CONTEXT)
        throw new Error('You must use DialogProvider to define the dialog manager context.');

    const contentManager = useContext(DIALOG_MANAGER_CONTEXT);
    if (!contentManager)
        throw new Error('Managed content must be used within a Provider');

    return contentManager;
}