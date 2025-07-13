import { Button, ButtonProps } from '@syren-dev-tech/confects/buttons';
import { Icon } from '@syren-dev-tech/confects/decorations';
import { ReactNode } from 'react';

export type DialogControlProps = {
    text?: ReactNode
    icon?: string
} & ButtonProps;

export function DialogControl(
    {
        text,
        icon,
        ...props
    }: DialogControlProps
) {
    return <Button
        {...props}
    >
        <Icon
            icon={icon || 'question'}
        />

        {
            text &&
            <span>
                {text}
            </span>
        }
    </Button>;
}