import './styles/modal.scss';
import { DialogControl, DialogControlProps, useModals } from 'lib/dialogs';
import { getClassName, makeDraggable } from '@chrisofnormandy/confects/helpers';
import { Glyph } from '@chrisofnormandy/confects/buttons';
import { Heading } from '@chrisofnormandy/confects/decorations';
import { HTML_FormProps } from '@chrisofnormandy/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { ModalBody } from './fragments/ModalBody';
import { ModalFooter } from './fragments/ModalFooter';
import { ModalHeader, ModalHeaderProps } from './fragments/ModalHeader';
import { MouseEvent, ReactNode } from 'react';
import { ThemeProps, themes } from '@chrisofnormandy/confetti/themes';

type HeaderProps = {
    heading?: ReactNode
} & ModalHeaderProps;

export type ModalProps = {
    cancelButton?: DialogControlProps
    closeButton?: DialogControlProps
    mobile?: boolean | 'header'
    okButton?: DialogControlProps
    header?: HeaderProps
} & HTML_FormProps
    & IManagedContentProps
    & ThemeProps;

export function Modal(
    {
        cancelButton,
        children,
        className,
        closeButton,
        header,
        theme,
        mobile,
        okButton,
        ...props
    }: ModalProps
) {

    const modals = useModals();
    const draggableProps = mobile && makeDraggable(props.id);

    const { heading, ...headerProps } = header || {};

    return <form
        className={getClassName('modal', className, themes.getStyles(theme || { background: { style: 'body' } }))}
        {...props}
        {...(mobile !== 'header' && mobile && draggableProps || {})}
    >
        <ModalHeader
            {...headerProps}
        >
            <Heading>
                {heading}
            </Heading>

            <span>
                <Glyph
                    icon={closeButton?.icon || 'x-lg'}
                    onClick={(e) => {
                        modals.close(props.id);
                        if (closeButton?.onClick)
                            closeButton.onClick(e as MouseEvent<HTMLButtonElement>);
                    }}
                />
            </span>
        </ModalHeader>

        <ModalBody>
            {children}
        </ModalBody>

        <ModalFooter
            theme={{ background: { style: 'secondary-compliment' } }}
        >
            <DialogControl
                text='Cancel'
                onClick={(() => modals.close(props.id))}
                theme={{
                    background: { style: 'secondary' },
                    border: {
                        mono: 2,
                        style: 'secondary'
                    }
                }}
                {...cancelButton}
            />

            <DialogControl
                text='OK'
                onClick={!okButton?.submit ? (() => modals.close(props.id)) : undefined}
                theme={{
                    background: { style: 'success' },
                    border: {
                        mono: 2,
                        style: 'success'
                    }
                }}
                {...okButton}
            />
        </ModalFooter>
    </form>;
}