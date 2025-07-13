import './styles/modal-header.scss';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { Glyph, GlyphProps } from '@syren-dev-tech/confects/buttons';
import { Heading, HeadingProps } from '@syren-dev-tech/confects/decorations';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { ManagedContent } from 'lib/managed';
import { ModalProps } from 'lib/dialogs';
import { ReactNode } from 'react';
import { ThemeProps, themes } from '@syren-dev-tech/confetti/themes';

export type IModalHeaderProps = {
    heading?: ReactNode
    parts?: {
        heading?: HeadingProps
        closeButton?: GlyphProps
    }
} & HTML_DivProps
    & ThemeProps;

export type ModalHeaderProps = {
    modal: ManagedContent<ModalProps>
} & IModalHeaderProps;

export function ModalHeader(
    {
        className,
        heading,
        modal,
        parts,
        theme,
        ...props
    }: ModalHeaderProps
) {
    return <div
        className={getClassName('modal-header', themes.getStyles(theme), className)}
        {...props}
    >
        <Heading
            {...parts?.heading}
        >
            {heading}
        </Heading>

        <span>
            <Glyph
                icon='x-lg'
                onClick={(e) => {
                    modal.close();
                    parts?.closeButton?.onClick?.(e);
                }}
            />
        </span>
    </div>;
}