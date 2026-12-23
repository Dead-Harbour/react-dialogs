import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import type { ToastProps } from '>toasts';
import { ToastsManager } from '>toasts';
import type { Context } from 'react';
import { createContext, useContext, useEffect, useRef } from 'react';

type ToastType = ToastProps;

let TOAST_MANAGER_CONTEXT: Context<ToastsManager> | undefined;

export function ToastProvider({ children }: HtmlElementProps<'div'>) {
    const contentManager = useRef(new ToastsManager('toasts')).current;

    useEffect(() => {
        TOAST_MANAGER_CONTEXT = createContext(contentManager);
    }, []);

    return (
        <>
            {TOAST_MANAGER_CONTEXT ? <TOAST_MANAGER_CONTEXT.Provider value={contentManager}>{children}</TOAST_MANAGER_CONTEXT.Provider> : children}

            <contentManager.Render {...({} as ToastType)} />
        </>
    );
}

export function useToasts() {
    if (!TOAST_MANAGER_CONTEXT) throw new Error('You must use ToastProvider to define the toast manager context.');

    const contentManager = useContext(TOAST_MANAGER_CONTEXT);
    if (!contentManager) throw new Error('Managed content must be used within a Provider');

    return contentManager;
}
