import './styles/modal.scss';
import { getClassName, makeDraggable } from '@syren-dev-tech/confects/helpers';
import { HTML_FormProps } from '@syren-dev-tech/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { IModalFooterProps, ModalFooter } from './fragments/ModalFooter';
import { ModalHeader, IModalHeaderProps } from './fragments/ModalHeader';
import { ModalMain, ModalMainProps } from './fragments/ModalMain';
import { ThemeProp, ThemeProps, themes } from '@syren-dev-tech/confetti/themes';
import { useActionState } from 'react';
import { useModals } from 'lib/dialogs';

export type IModalProps = {
    mobile?: boolean | 'header'
    parts?: {
        footer?: IModalFooterProps
        header?: IModalHeaderProps
        main?: ModalMainProps
    }
    onSubmitAction?: (formData: FormData) => Error | null | Promise<Error | null>
} & HTML_FormProps
    & ThemeProps

export type ModalProps = IModalProps & IManagedContentProps

const DEFAULT_THEME: ThemeProp = { background: { style: 'body' } };

export function Modal(
    {
        children,
        className,
        theme = DEFAULT_THEME,
        parts,
        mobile,
        onSubmitAction,
        ...props
    }: ModalProps
) {

    const modals = useModals();
    const modal = modals.get(props.id);
    const draggableProps = mobile && makeDraggable(props.id);

    const [
        error,
        submitAction,
        isPending
    ] = useActionState<Error | null, FormData>(
        async (_previousState, formData) => {
            if (!modal)
                return new Error('Modal not found');

            const err = await onSubmitAction?.(formData);
            if (err)
                return err;

            modal.close();

            return null;
        }, null
    );

    if (!modal)
        return null;

    return <form
        className={getClassName('modal', themes.getStyles(theme), className)}
        {...props}
        {...((mobile !== 'header' && mobile) && draggableProps)}
        action={submitAction}
        onReset={() => modal?.close()}
    >
        <ModalHeader
            modal={modal}
            {...parts?.header}
        />

        <ModalMain
            {...parts?.main}
        >
            {error && error.message}

            {children}
        </ModalMain>

        <ModalFooter
            modal={modal}
            theme={{ background: { style: 'secondary-compliment' } }}
            {...parts?.footer}
            disabled={isPending}
        />
    </form>;
}