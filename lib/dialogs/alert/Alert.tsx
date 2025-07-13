import './styles/alert.scss';
import { Button } from '@syren-dev-tech/confects/buttons';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { ReactNode } from 'react';
import { ThemeProp, themes } from '@syren-dev-tech/confetti/themes';
import { useDialogs } from 'lib/dialogs';

interface AlertThemeScheme {
    button?: ThemeProp
    container?: ThemeProp
}

export type AlertProps = {
    message: ReactNode
    scheme?: AlertThemeScheme
} & HTML_DivProps
    & IManagedContentProps

export function Alert(
    {
        children,
        className,
        message,
        scheme,
        ...props
    }: AlertProps
) {
    const dialogs = useDialogs();

    return <div
        className={getClassName('dialog alert', className, themes.getStyles(scheme?.container))}
        {...props}
    >
        <div
            className='alert-body'
        >
            <span
                className='message'
            >
                {message}
            </span>

            {children}
        </div>

        <div
            className='alert-footer'
        >
            <Button
                onClick={() => dialogs.close(props.id)}
                theme={scheme?.button}
            >
                OK
            </Button>
        </div>
    </div>;
}