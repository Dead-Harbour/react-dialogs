import './styles/toast.scss';
import { getClassName } from '@chrisofnormandy/confects/helpers';
import { Heading } from '@chrisofnormandy/confects/decorations';
import { HTML_DivProps } from '@chrisofnormandy/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { ReactNode } from 'react';

export type ToastStyle = 'info' | 'success' | 'warning' | 'error';

export type ToastProps = {
    heading?: ReactNode
    styleType?: ToastStyle
}
    & HTML_DivProps
    & IManagedContentProps;

export function Toast(
    {
        children,
        className,
        heading,
        styleType,
        ...props
    }: ToastProps
) {
    return <div
        className={getClassName('toast', styleType, className)}
        {...props}
    >
        <Heading
            className='toast-heading'
        >
            {heading}
        </Heading>

        <div
            className='toast-body'
        >
            {children}
        </div>
    </div>;
}