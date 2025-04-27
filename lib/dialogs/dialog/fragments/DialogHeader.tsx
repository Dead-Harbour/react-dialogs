import './styles/dialog-header.scss';
import { getClassName } from '@chrisofnormandy/confects/helpers';
import { HTML_DivProps } from '@chrisofnormandy/confects/types';
import { ThemeProps, themes } from '@chrisofnormandy/confetti/themes';

export type DialogHeaderProps = HTML_DivProps & ThemeProps;

export function DialogHeader(
    {
        children,
        className,
        theme,
        ...props
    }: DialogHeaderProps
) {
    return <div
        className={getClassName('dialog-header', className, themes.getStyles(theme))}
        {...props}
    >
        {children}
    </div>;
}