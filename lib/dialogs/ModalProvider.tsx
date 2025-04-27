import { HTMLElementProps } from '@chrisofnormandy/confects/types';
import { ContentManager } from 'lib/managed';
import { ModalProps } from 'lib/dialogs';
import { Context, createContext, useContext, useEffect, useRef } from 'react';
import './styles/modal-provider.scss';

type ModalType = ModalProps;

let MODAL_MANAGER_CONTEXT: Context<ContentManager<ModalType>> | undefined;

export function ModalProvider(
    {
        children
    }: HTMLElementProps
) {
    const contentManager = useRef(new ContentManager<ModalType>('modals')).current;

    useEffect(() => {
        MODAL_MANAGER_CONTEXT = createContext(contentManager);
    }, []);

    return <>
        {
            MODAL_MANAGER_CONTEXT
                ? <MODAL_MANAGER_CONTEXT.Provider
                    value={contentManager}
                >
                    {children}
                </MODAL_MANAGER_CONTEXT.Provider>
                : children
        }

        <contentManager.Render
            {...{} as ModalType}
        />
    </>;
}

export function useModals() {
    if (!MODAL_MANAGER_CONTEXT)
        throw new Error('You must use ModalProvider to define the modal manager context.');

    const contentManager = useContext(MODAL_MANAGER_CONTEXT);
    if (!contentManager)
        throw new Error('Managed content must be used within a Provider');

    return contentManager;
}