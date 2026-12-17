export interface EventHandler {
    execute: (...args: any[]) => Promise<void>;
}
