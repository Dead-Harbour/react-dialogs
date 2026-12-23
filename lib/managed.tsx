import type { ComponentType } from "react";

export interface IManagedContentProps {
    id?: string;
}

export class ContentManager<T extends IManagedContentProps> {
    private components = new Map<string, ComponentType<T>>();
    public id: string;

    constructor(id: string) {
        this.id = id;
    }

    add(key: string, component: ComponentType<T>): string {
        this.components.set(key, component);
        return key;
    }

    remove(key: string): boolean {
        return this.components.delete(key);
    }

    clear(): void {
        this.components.clear();
    }

    get(key: string): ComponentType<T> | undefined {
        return this.components.get(key);
    }

    list(): [string, ComponentType<T>][] {
        return Array.from(this.components);
    }

    Render(props: T) {
        return (
            <>
                {this.list().map(([key, Component]) => (
                    <Component key={key} id={key} {...props} />
                ))}
            </>
        );
    }
}
