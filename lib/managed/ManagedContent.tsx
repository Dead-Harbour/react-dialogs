import { ComponentType, memo } from 'react';
import { ContentManager } from './ContentManager';

export interface IManagedContentProps {
    id: string
}

export class ManagedContent<P extends IManagedContentProps> {

    readonly id: string;

    private readonly manager: ContentManager<P>;

    private readonly Content: ComponentType<P>;

    private props?: P;

    hidden = false;

    open() {
        this.manager.open(this.id);

        return this;
    }

    close() {
        this.manager.close(this.id);

        return this;
    }

    hide() {
        this.hidden = true;

        return this;
    }

    show() {
        this.hidden = false;

        return this;
    }

    setProps(props: P) {
        this.props = props;

        return this;
    }

    addProps(props: Partial<P>) {
        this.props = {
            ...this.props,
            ...props
        } as P;

        return this;
    }

    getProps() {
        return this.props;
    }

    Render(props: P) {
        return memo(this.Content)(props);
    }

    constructor(manager: ContentManager<P>, id: string, content: ComponentType<P>) {
        this.manager = manager;
        this.id = id;
        this.Content = content;

        this.Render = this.Render.bind(this);
    }
}