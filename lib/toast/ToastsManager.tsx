import { ContentManager } from '>managed';
import type { ToastProps, ToastStyle } from '>toasts';
import { Toast } from '>toasts';
import type { ReactNode } from 'react';
import { memo } from 'react';
import { v4 } from 'uuid';

export class ToastsManager extends ContentManager<ToastProps> {
    create(styleType: ToastStyle, message: ReactNode, heading?: ReactNode) {
        const ToastMemo = (props: ToastProps) => (
            <Toast heading={heading} styleType={styleType} {...props}>
                {message}
            </Toast>
        );

        return this.add(v4(), memo(ToastMemo));
    }

    info(message: ReactNode, heading?: ReactNode) {
        return this.create('info', message, heading);
    }

    success(message: ReactNode, heading?: ReactNode) {
        return this.create('success', message, heading);
    }

    warning(message: ReactNode, heading?: ReactNode) {
        return this.create('warning', message, heading);
    }

    error(message: ReactNode, heading?: ReactNode) {
        return this.create('error', message, heading);
    }
}
