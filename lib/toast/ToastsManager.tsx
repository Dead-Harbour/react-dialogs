import { ContentManager } from 'lib/managed';
import { memo, ReactNode } from 'react';
import { Toast, ToastProps, ToastStyle } from 'lib/toasts';
import { v4 } from 'uuid';

export class ToastsManager extends ContentManager<ToastProps> {
    create(styleType: ToastStyle, message: ReactNode, heading?: ReactNode) {
        this.add(
            v4(),
            memo((props) => <Toast
                heading={heading}
                styleType={styleType}
                {...props}
            >
                {message}
            </Toast>)
        );
    }

    info(message: ReactNode, heading?: ReactNode) {
        this.create('info', message, heading);
    }

    success(message: ReactNode, heading?: ReactNode) {
        this.create('success', message, heading);
    }

    warning(message: ReactNode, heading?: ReactNode) {
        this.create('warning', message, heading);
    }

    error(message: ReactNode, heading?: ReactNode) {
        this.create('error', message, heading);
    }
}