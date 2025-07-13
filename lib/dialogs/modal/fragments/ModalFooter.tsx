import './styles/modal-footer.scss';
import { DialogControl, DialogControlProps, ModalProps } from 'lib/dialogs';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { ThemeProps, themes } from '@syren-dev-tech/confetti/themes';
import { ManagedContent } from 'lib/managed';

export type IModalFooterProps = {
    parts?: {
        cancelButton?: DialogControlProps
        okButton?: DialogControlProps
    }
} & HTML_DivProps & ThemeProps;

export type ModalFooterProps = {
    modal: ManagedContent<ModalProps>
    disabled: boolean
} & IModalFooterProps

export function ModalFooter(
    {
        className,
        disabled,
        modal,
        parts,
        theme,
        ...props
    }: ModalFooterProps
) {
    return <div
        className={getClassName('modal-footer', themes.getStyles(theme), className)}
        {...props}
    >
        <DialogControl
            text='Cancel'
            theme={{
                background: { style: 'secondary' },
                border: {
                    mono: 2,
                    style: 'secondary'
                }
            }}
            disabled={disabled}
            {...parts?.cancelButton}
            reset={modal.id}
        />

        <DialogControl
            text='OK'
            theme={{
                background: { style: 'success' },
                border: {
                    mono: 2,
                    style: 'success'
                }
            }}
            disabled={disabled}
            {...parts?.okButton}
            submit={modal.id}
        />
    </div>;
}