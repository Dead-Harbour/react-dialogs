import { v4 } from 'uuid';
import type { IDialog, IDialogChildContext } from '>dialogs/DialogContext';
import { mergeDialogDefaults } from '>dialogs/DialogContext';
import type { ComponentType } from 'react';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';

/**
 * DialogBuilder provides a fluent interface for creating dialogs with defaults
 */
export class DialogBuilder {
    private dialog: Partial<IDialog>;
    private element: ComponentType<HtmlElementProps<'div'>> | undefined;

    constructor(id?: string, initialDialog?: Partial<IDialog>) {
        this.dialog = initialDialog ?? {};
        if (id) {
            this.dialog.id = id;
        } else {
            this.dialog.id = v4();
        }
    }

    /**
     * Set the dialog element component
     */
    setElement(element: ComponentType<HtmlElementProps<'div'>>): this {
        this.element = element;
        return this;
    }

    /**
     * Set the header text
     */
    setHeaderText(text: string): this {
        if (!this.dialog.header) {
            this.dialog.header = { props: {}, closeButton: { props: {} }, minimizeButton: { props: {} } };
        }
        this.dialog.header.text = text;
        return this;
    }

    /**
     * Set the header close button text
     */
    setHeaderCloseButtonText(text: string): this {
        if (!this.dialog.header) {
            this.dialog.header = { props: {}, closeButton: { props: {} }, minimizeButton: { props: {} } };
        }
        this.dialog.header.closeButton.text = text;
        return this;
    }

    /**
     * Set the footer okay button text
     */
    setFooterOkayButtonText(text: string): this {
        if (!this.dialog.footer) {
            this.dialog.footer = { props: {}, okayButton: { props: {} }, closeButton: { props: {} } };
        }
        this.dialog.footer.okayButton.text = text;
        return this;
    }

    /**
     * Set the footer close button text
     */
    setFooterCloseButtonText(text: string): this {
        if (!this.dialog.footer) {
            this.dialog.footer = { props: {}, okayButton: { props: {} }, closeButton: { props: {} } };
        }
        this.dialog.footer.closeButton.text = text;
        return this;
    }

    /**
     * Build the final dialog context
     */
    build(): IDialogChildContext {
        if (!this.element) {
            throw new Error('Dialog element must be set before building');
        }

        const merged = mergeDialogDefaults(this.dialog);
        return {
            ...merged,
            Element: this.element,
        };
    }
}
