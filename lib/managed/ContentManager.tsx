import { ComponentType, Dispatch, useEffect, useState } from 'react';
import { IManagedContentProps, ManagedContent } from 'lib/managed';
import { getClassName } from '@syren-dev-tech/confects/helpers';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';

export class ContentManager<P extends IManagedContentProps> {

    readonly id: string;

    private readonly content = new Map<string, ManagedContent<P>>();

    private updater?: Dispatch<boolean>;

    private update() {
        if (!this.updater)
            throw new Error('Missing dispatcher function.');

        console.debug(this.id, ': Update');

        this.updater(false);

        return this;
    }

    get(id: string) {
        return this.content.get(id);
    }

    add(id: string, content: ComponentType<P>) {
        console.debug(this.id, 'Add content', id);

        this.content.delete(id);
        const managedContent = new ManagedContent<P>(this, id, content);
        this.content.set(id, managedContent);

        return managedContent;
    }

    open(...ids: string[]) {
        if (ids.length === 0) {
            console.debug(this.id, ': Open all content');

            this.content.forEach((content) => content.show());
        }
        else {
            console.debug(this.id, ': Open by id ---', ...ids);

            ids.forEach((id) => this.content.get(id)?.show());
        }

        return this.update();
    }

    close(...ids: string[]) {
        if (ids.length === 0) {
            console.debug(this.id, ': Close all content');

            this.content.clear();
        }
        else {
            console.debug(this.id, ': Close by id ---', ...ids);

            ids.forEach((id) => this.content.delete(id));
        }

        return this.update();
    }

    getHidden() {
        return Array.from(this.content).filter(([, content]) => content.hidden);
    }

    getShown() {
        return Array.from(this.content).filter(([, content]) => !content.hidden);
    }

    Render(props?: HTML_DivProps) {
        const [shown, setShown] = useState(this.getShown());

        useEffect(() => {
            this.updater = () => setShown(this.getShown());

            return () => {
                this.updater = undefined;
            };
        }, []);

        return <div
            className={getClassName('content-manager', shown.length !== 0 && 'with-content')}
            id={this.id}
            {...props}
        >
            {
                shown.map(([id, content]) => {
                    return <content.Render
                        key={id}
                        {...content.getProps() ?? {} as P}
                        id={id}
                    />;
                })
            }
        </div>;
    }

    constructor(id: string) {
        this.id = id;

        this.open = this.open.bind(this);
        this.Render = this.Render.bind(this);
    }
}