import type { ButtonProps } from "@dead-harbour/react-elements/buttons";
import type { HtmlElementProps } from "@dead-harbour/react-elements/types";
import type { ThemeProps } from "@dead-harbour/scss-rigging/themes";
import { createContext, type ComponentType } from "react";

const defaultButtonProps: ButtonProps = {};

const defaultElementProps: HtmlElementProps<'div'> & ThemeProps = {};

export const DEFAULT_DIALOG: Partial<IDialog> = {
    header: {
        props: defaultElementProps,
        text: undefined,
        closeButton: {
            props: defaultButtonProps,
            text: '✕',
            icon: undefined,
        },
        minimizeButton: {
            props: defaultButtonProps,
            text: '−',
            icon: undefined,
        },
    },
    body: {
        props: defaultElementProps,
    },
    footer: {
        props: defaultElementProps,
        okayButton: {
            props: defaultButtonProps,
            text: 'OK',
            icon: undefined,
        },
        closeButton: {
            props: defaultButtonProps,
            text: 'Close',
            icon: undefined,
        },
    },
};

export interface IDialog {
    id: string;
    header: {
        props: HtmlElementProps<'div'> & ThemeProps;
        text?: string;
        closeButton: {
            props: ButtonProps;
            text?: string;
            icon?: string;
        };
        minimizeButton: {
            props: ButtonProps;
            text?: string;
            icon?: string;
        };
    };
    body: {
        props: HtmlElementProps<'div'> & ThemeProps;
    };
    footer: {
        props: HtmlElementProps<'div'> & ThemeProps;
        okayButton: {
            props: ButtonProps;
            text?: string;
            icon?: string;
        };
        closeButton: {
            props: ButtonProps;
            text?: string;
            icon?: string;
        };
    };
}

export interface IDialogChildContext extends IDialog {
    Element: ComponentType<HtmlElementProps<'div'>>;
}

export interface IDialogContext {
    close: (dialog: IDialogChildContext) => void;
    open: (dialog: IDialogChildContext) => void;
    list: () => [string, IDialogChildContext][];
}

export const DialogContext = createContext<IDialogContext>({} as IDialogContext);
export const DialogChildContext = createContext<IDialogChildContext>({} as IDialogChildContext);

/**
 * Helper function to merge partial dialog with defaults
 */
export function mergeDialogDefaults(partial: Partial<IDialog>): IDialog {
    return {
        id: partial.id ?? '',
        header: {
            props: { ...defaultElementProps, ...partial.header?.props },
            text: partial.header?.text,
            closeButton: {
                props: { ...defaultButtonProps, ...partial.header?.closeButton?.props },
                text: partial.header?.closeButton?.text ?? DEFAULT_DIALOG.header?.closeButton?.text,
                icon: partial.header?.closeButton?.icon,
            },
            minimizeButton: {
                props: { ...defaultButtonProps, ...partial.header?.minimizeButton?.props },
                text: partial.header?.minimizeButton?.text ?? DEFAULT_DIALOG.header?.minimizeButton?.text,
                icon: partial.header?.minimizeButton?.icon,
            },
        },
        body: {
            props: { ...defaultElementProps, ...partial.body?.props },
        },
        footer: {
            props: { ...defaultElementProps, ...partial.footer?.props },
            okayButton: {
                props: { ...defaultButtonProps, ...partial.footer?.okayButton?.props },
                text: partial.footer?.okayButton?.text ?? DEFAULT_DIALOG.footer?.okayButton?.text,
                icon: partial.footer?.okayButton?.icon,
            },
            closeButton: {
                props: { ...defaultButtonProps, ...partial.footer?.closeButton?.props },
                text: partial.footer?.closeButton?.text ?? DEFAULT_DIALOG.footer?.closeButton?.text,
                icon: partial.footer?.closeButton?.icon,
            },
        },
    };
}
