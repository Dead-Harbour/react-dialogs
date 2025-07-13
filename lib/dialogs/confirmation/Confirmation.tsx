import './styles/confirmation.scss';
import { Button } from '@syren-dev-tech/confects/buttons';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { ReactNode } from 'react';
import { ThemeProp, themes } from '@syren-dev-tech/confetti/themes';
import { useDialogs } from 'lib/dialogs';

interface ConfirmationThemeScheme {
    cancelButton?: ThemeProp
    container?: ThemeProp
    okButton?: ThemeProp
}

export type ConfirmationProps = {
    message: ReactNode
    onCancel: () => void
    onConfirm: () => void
    scheme?: ConfirmationThemeScheme
} & HTML_DivProps
    & IManagedContentProps

export function Confirmation(
    {
        children,
        className,
        message,
        onCancel,
        onConfirm,
        scheme,
        ...props
    }: ConfirmationProps
) {
    const dialogs = useDialogs();

    return <div
        className={getClassName('dialog confirmation', className, themes.getStyles(scheme?.container))}
        {...props}
    >
        <div
            className='confirmation-body'
        >
            <span
                className='message'
            >
                {message}
            </span>

            {children}
        </div>

        <div
            className='confirmation-footer'
        >
            <Button
                onClick={() => {
                    onCancel();
                    dialogs.close(props.id);
                }}
                theme={scheme?.cancelButton}
            >
                Cancel
            </Button>

            <Button
                onClick={() => {
                    onConfirm();
                    dialogs.close(props.id);
                }}
                theme={scheme?.okButton}
            >
                OK
            </Button>
        </div>
    </div>;
}