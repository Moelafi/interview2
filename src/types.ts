export type ToDoStatus = "done" | "active";

export interface ToDoItem {
    id: string;
    title: string;
    status: ToDoStatus;
}