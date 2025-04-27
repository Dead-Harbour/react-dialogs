import './styles/modal-body.scss';
import { getClassName } from '@chrisofnormandy/confects/helpers';
import { HTML_DivProps } from '@chrisofnormandy/confects/types';
import { ThemeProps, themes } from '@chrisofnormandy/confetti/themes';

export type ModalBodyProps = HTML_DivProps & ThemeProps;

export function ModalBody(
    {
        children,
        className,
        theme,
        ...props
    }: ModalBodyProps
) {
    return <div
        className={getClassName('modal-body', className, themes.getStyles(theme))}
        {...props}
    >
        {children}
    </div>;
}