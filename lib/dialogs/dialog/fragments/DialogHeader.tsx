import './styles/dialog-header.scss';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { ThemeProps, themes } from '@syren-dev-tech/confetti/themes';
import { ManagedContent } from 'lib/managed';
import { DialogProps } from '../Dialog';
import { ReactNode } from 'react';
import { Heading, HeadingProps } from '@syren-dev-tech/confects/decorations';
import { Glyph, GlyphProps } from '@syren-dev-tech/confects/buttons';

export type IDialogHeaderProps = {
    heading?: ReactNode
    parts?: {
        heading?: HeadingProps
        closeButton?: GlyphProps
    }
} & HTML_DivProps
    & ThemeProps

export type DialogHeaderProps = {
    dialog: ManagedContent<DialogProps>
} & IDialogHeaderProps;

export function DialogHeader(
    {
        className,
        heading,
        dialog,
        parts,
        theme,
        ...props
    }: DialogHeaderProps
) {
    return <div
        className={getClassName('dialog-header', className, themes.getStyles(theme))}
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
                    dialog.close();
                    parts?.closeButton?.onClick?.(e);
                }}
            />
        </span>
    </div>;
}