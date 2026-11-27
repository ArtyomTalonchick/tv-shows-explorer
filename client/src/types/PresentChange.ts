// The UI side's way to show a store change of a task: it gets the change and runs it — inside a view transition, say
// — and resolves when the change is shown. The change itself stays the task's.
export type PresentChange = (change: () => void) => Promise<void>;
