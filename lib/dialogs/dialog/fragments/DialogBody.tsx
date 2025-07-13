import './styles/dialog-body.scss';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { ThemeProps, themes } from '@syren-dev-tech/confetti/themes';

export type DialogBodyProps = HTML_DivProps & ThemeProps;

export function DialogBody(
    {
        children,
        className,
        theme,
        ...props
    }: DialogBodyProps
) {
    return <div
        className={getClassName('dialog-body', themes.getStyles(theme), className)}
        {...props}
    >
        {children}
    </div>;
}