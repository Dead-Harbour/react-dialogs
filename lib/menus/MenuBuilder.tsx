import { v4 } from 'uuid';
import type { IMenuOption, IMenuChildContext } from '>menus/MenuContext';
import type { ComponentType } from 'react';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';

/**
 * MenuOptionBuilder provides a fluent interface for building menu options
 */
export class MenuOptionBuilder {
    private option: Partial<IMenuOption>;

    constructor(id?: string) {
        this.option = {
            id: id ?? v4(),
        };
    }

    /**
     * Set the option text
     */
    setText(text: string): this {
        this.option.text = text;
        return this;
    }

    /**
     * Set the option icon
     */
    setIcon(icon: string): this {
        this.option.icon = icon;
        return this;
    }

    /**
     * Set the option action
     */
    setAction(action: () => boolean): this {
        this.option.action = action;
        return this;
    }

    /**
     * Add a sub-option
     */
    addOption(option: IMenuOption): this {
        if (!this.option.options) {
            this.option.options = [];
        }
        this.option.options.push(option);
        return this;
    }

    /**
     * Build the menu option
     */
    build(): IMenuOption {
        return this.option as IMenuOption;
    }
}

/**
 * MenuBuilder provides a fluent interface for creating menus
 */
export class MenuBuilder {
    private options: IMenuOption[] = [];
    private id: string;
    private element: ComponentType<HtmlElementProps<'menu'>> | undefined;

    constructor(id?: string, initialOptions?: IMenuOption[], element?: ComponentType<HtmlElementProps<'menu'>>) {
        this.id = id ?? v4();
        this.options = initialOptions ?? [];
        this.element = element;
    }

    /**
     * Add a new menu option using a builder
     */
    addOption(id?: string): MenuOptionBuilder {
        const builder = new MenuOptionBuilder(id);
        const option = builder.build();
        this.options.push(option);
        return new MenuOptionBuilder(option.id);
    }

    /**
     * Add a pre-built menu option
     */
    addRawOption(option: IMenuOption): this {
        this.options.push(option);
        return this;
    }

    /**
     * Add multiple options at once
     */
    addOptions(options: IMenuOption[]): this {
        this.options.push(...options);
        return this;
    }

    /**
     * Set the menu element component
     */
    setElement(element: ComponentType<HtmlElementProps<'menu'>>): this {
        this.element = element;
        return this;
    }

    /**
     * Remove an option by id
     */
    removeOption(id: string): this {
        this.options = this.options.filter(opt => opt.id !== id);
        return this;
    }

    /**
     * Clear all options
     */
    clear(): this {
        this.options = [];
        return this;
    }

    /**
     * Get all options
     */
    getOptions(): IMenuOption[] {
        return [...this.options];
    }

    /**
     * Build the final menu context
     */
    build(element?: ComponentType<HtmlElementProps<'menu'>>): IMenuChildContext {
        const finalElement = element ?? this.element;
        if (!finalElement) {
            throw new Error('Menu element must be set before building');
        }

        return {
            id: this.id,
            options: this.options,
            Element: finalElement,
        };
    }
}
