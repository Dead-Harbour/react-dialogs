import './styles/modal-body.scss';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { ThemeProps, themes } from '@syren-dev-tech/confetti/themes';

export type ModalMainProps = HTML_DivProps & ThemeProps;

export function ModalMain(
    {
        children,
        className,
        theme,
        ...props
    }: ModalMainProps
) {
    return <div
        className={getClassName('modal-body', className, themes.getStyles(theme))}
        {...props}
    >
        {children}
    </div>;
}