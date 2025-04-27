import './styles/modal-footer.scss';
import { getClassName } from '@chrisofnormandy/confects/helpers';
import { HTML_DivProps } from '@chrisofnormandy/confects/types';
import { ThemeProps, themes } from '@chrisofnormandy/confetti/themes';

export type ModalFooterProps = HTML_DivProps & ThemeProps;

export function ModalFooter(
    {
        children,
        className,
        theme,
        ...props
    }: ModalFooterProps
) {
    return <div
        className={getClassName('modal-footer', className, themes.getStyles(theme))}
        {...props}
    >
        {children}
    </div>;
}