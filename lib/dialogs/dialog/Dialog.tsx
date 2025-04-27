import './styles/dialog.scss';
import { DialogBody, DialogControl, DialogControlProps, DialogFooter, DialogHeader, useDialogs } from 'lib/dialogs';
import { getClassName, makeDraggable } from '@chrisofnormandy/confects/helpers';
import { Glyph } from '@chrisofnormandy/confects/buttons';
import { Heading } from '@chrisofnormandy/confects/decorations';
import { HTML_DivProps } from '@chrisofnormandy/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { MouseEvent, ReactNode } from 'react';

export type IDialogProps = {
    cancelButton?: DialogControlProps
    closeButton?: DialogControlProps
    heading?: ReactNode
    mobile?: boolean | 'header'
    okButton?: DialogControlProps
} & HTML_DivProps;

export type DialogProps = IDialogProps & IManagedContentProps;

export function Dialog(
    {
        cancelButton,
        children,
        className,
        closeButton,
        heading,
        mobile,
        okButton,
        ...props
    }: DialogProps
) {
    const dialogs = useDialogs();
    const draggableProps = mobile && makeDraggable(props.id);

    return <div
        className={getClassName('dialog f-body', className)}
        {...props}
        {...(mobile !== 'header' && mobile && draggableProps || {})}
    >
        <DialogHeader
            className={getClassName(!heading && 'no-heading')}
            {...(mobile === 'header' && draggableProps || {})}
        >
            <Heading>
                {heading}
            </Heading>

            <span>
                <Glyph
                    icon={closeButton?.icon || 'x-lg'}
                    onClick={(e) => {
                        dialogs.close(props.id);
                        if (closeButton?.onClick)
                            closeButton.onClick(e as MouseEvent<HTMLButtonElement>);
                    }}
                />
            </span>
        </DialogHeader>

        <DialogBody>
            {children}
        </DialogBody>

        <DialogFooter>
            <DialogControl
                text='Cancel'
                onClick={() => dialogs.close(props.id)}
                {...cancelButton}
            />

            <DialogControl
                text='OK'
                onClick={() => dialogs.close(props.id)}
                {...okButton}
            />
        </DialogFooter>
    </div>;
}