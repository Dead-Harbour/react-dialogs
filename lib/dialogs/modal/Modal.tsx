import { useDialog, useDialogs } from '>dialogs/DialogProvider';
import { Button } from '@dead-harbour/react-elements/buttons';
import { Heading, Icon } from '@dead-harbour/react-elements/decorations';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import { getClassName } from '@dead-harbour/shipshape/props';

export interface ModalProps extends HtmlElementProps<'div'> {}

export function Modal({ children, className, ...props }: Readonly<ModalProps>) {
    const dialog = useDialog();
    const dialogs = useDialogs();

    return (
        <div className={getClassName('dialog modal', className)} {...props} id={dialog.id}>
            <div {...dialog.header.props} className={getClassName('dialog-header', dialog.header.props.className, dialog.header.props.theme?.toClassName())}>
                <Heading>{dialog.header.text}</Heading>

                <Button {...dialog.header.closeButton.props} onClick={() => dialogs.close(dialog)}>
                    {dialog.header.closeButton.icon && <Icon icon={dialog.header.closeButton.icon} />}

                    <span>{dialog.header.closeButton.text}</span>
                </Button>
            </div>

            <div {...dialog.body.props} className={getClassName('dialog-body', dialog.body.props.className, dialog.body.props.theme?.toClassName())}>
                <form>{children}</form>
            </div>

            <div {...dialog.footer.props} className={getClassName('dialog-footer', dialog.footer.props.className, dialog.footer.props.theme?.toClassName())}>
                <Button {...dialog.footer.closeButton.props} onClick={() => dialogs.close(dialog)}>
                    {dialog.footer.closeButton.icon && <Icon icon={dialog.footer.closeButton.icon} />}

                    <span>{dialog.footer.closeButton.text}</span>
                </Button>

                <Button {...dialog.footer.okayButton.props} onClick={() => dialogs.close(dialog)}>
                    {dialog.footer.okayButton.icon && <Icon icon={dialog.footer.okayButton.icon} />}

                    <span>{dialog.footer.okayButton.text}</span>
                </Button>
            </div>
        </div>
    );
}
