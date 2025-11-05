import { useCallback, useState, useEffect } from "react";
import { useForm } from "./useForm";
import { type ToDoItem } from "./types";

export function useToDosFilters(initialTodos: ToDoItem[]) {
    const [filteredToDos, setFilteredTodos] = useState(initialTodos);
    const { formState: filteringFormState, handleChange: handleFilteringChange } = useForm<{
        textFilter: string;
        statusFilter: string;
        showAsCards: boolean;
    }>({ textFilter: "", statusFilter: "", showAsCards: false });


    const { textFilter, statusFilter } = filteringFormState;


    const filterByText = useCallback((todos: ToDoItem[], text?: string) => {
        if (!text) return todos;
        const normalizedText = text.toLocaleLowerCase();
        return initialTodos.filter(item => item.title.toLocaleLowerCase().startsWith(normalizedText))
    }, [initialTodos])

    const filterByStatus = useCallback((todos: ToDoItem[]) => {
        if (!statusFilter) return todos;
        return todos.filter(item => item.status === statusFilter)
    }, [statusFilter]);


    useEffect(() => {
        const filteredByText = filterByText(initialTodos, textFilter);
        const filteredByStatus = filterByStatus(filteredByText);
        setFilteredTodos(filteredByStatus);
    }, [textFilter, statusFilter, initialTodos]);

    return {
        filteredToDos,
        handleFilteringChange,
        filteringFormState
    }
}