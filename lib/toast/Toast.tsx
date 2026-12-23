import './styles/toast.scss';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import type { IManagedContentProps } from '>managed';
import type { ReactNode } from 'react';

export type ToastStyle = 'info' | 'success' | 'warning' | 'error';

export type ToastProps = {
    heading?: ReactNode;
    styleType?: ToastStyle;
} & HtmlElementProps<'div'> &
    IManagedContentProps;

function getClassName(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ');
}

export function Toast({ children, className, heading, styleType, ...props }: ToastProps) {
    return (
        <div className={getClassName('toast', styleType, className)} {...props}>
            <h3 className='toast-heading'>{heading}</h3>

            <div className='toast-body'>{children}</div>
        </div>
    );
}
