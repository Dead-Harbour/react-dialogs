import './styles/dialog.scss';
import { DialogBody, DialogBodyProps, DialogHeader, IDialogHeaderProps, useDialogs } from 'lib/dialogs';
import { getClassName, makeDraggable } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { IManagedContentProps } from 'lib/managed';
import { ThemeProp, ThemeProps, themes } from '@syren-dev-tech/confetti/themes';

export type IDialogProps = {
    mobile?: boolean | 'header'
    parts?: {
        body?: DialogBodyProps
        header?: IDialogHeaderProps
    }
} & HTML_DivProps
    & ThemeProps

export type DialogProps = IDialogProps & IManagedContentProps;

const DEFAULT_THEME: ThemeProp = { background: { style: 'body' } };

export function Dialog(
    {
        children,
        className,
        mobile,
        parts,
        theme = DEFAULT_THEME,
        ...props
    }: DialogProps
) {
    const dialogs = useDialogs();
    const dialog = dialogs.get(props.id);
    const draggableProps = mobile && makeDraggable(props.id);

    if (!dialog)
        return null;

    return <div
        className={getClassName('dialog', themes.getStyles(theme), className)}
        {...props}
        {...((mobile !== 'header' && mobile) && draggableProps)}
    >
        <DialogHeader
            dialog={dialog}
            {...parts?.header}
        />

        <DialogBody
            {...parts?.body}
        >
            {children}
        </DialogBody>
    </div>;
}