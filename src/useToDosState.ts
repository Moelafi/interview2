import { useReducer } from "react"
import { useForm } from "./useForm"
import { type ToDoItem, type ToDoStatus } from "./types"

const mockData: ToDoItem[] = [
    { id: "1", title: "Review and update project docs", status: "done" },
    { id: "2", title: "Scheduele team meeting", status: "done" },
    { id: "3", title: "respond to emails", status: "done" },
    { id: "4", title: "Rprepare budget", status: "active" },
    { id: "5", title: "research new software", status: "active" },
    { id: "6", title: "organize files and clean up desktop", status: "active" },
]


type AddToDo = {
    type: "add",
    payload: ToDoItem
}


type DeleteToDo = {
    type: "delete",
    payload: string
}

type FilterToDos = {
    type: "filterText",
    payload: string
}


type ChangeToDoStatus = {
    type: "changeState",
    payload: {
        id: string;
        newState: boolean;
    }
}

type Action = AddToDo | DeleteToDo | ChangeToDoStatus | FilterToDos;

function reducer(state: ToDoItem[], action: Action) {
    switch (action.type) {
        case "add":
            return [...state, action.payload]
        case "delete":
            return state.filter(item => item.id !== action.payload)
        case "changeState":
            const { id, newState } = action.payload;
            const editedToDoIndex = state.findIndex((item: ToDoItem) => item.id === id);
            const editedItem = state[editedToDoIndex];
            const newStatus: ToDoStatus = newState ? "done" : "active";
            const newItem = { ...editedItem, status: newStatus };
            const stateClone = JSON.parse(JSON.stringify(state));
            stateClone[editedToDoIndex] = newItem;
            return stateClone;
        case "filterText":
            const filterText = action.payload.toLowerCase();
            return state.filter((item) => item.title.toLowerCase().startsWith(filterText))
        default:
            throw new Error("action not recognized");
    }
}


export function useToDosState() {
    const [todos, dispatch] = useReducer(reducer, mockData);
    const { formState, handleChange, reset } = useForm<{ itemName: string }>({ itemName: "" });


    function addNewToDo() {
        dispatch({
            type: "add",
            payload: { title: formState["itemName"], status: "active", id: crypto.randomUUID() }
        });
        reset()
    }

    function deleteToDo(id: string) {
        dispatch({ type: "delete", payload: id })
    }

    function changeState(id: string, newState: boolean) {
        dispatch({
            type: "changeState",
            payload: {
                id,
                newState
            }
        })
    }

    return {
        deleteToDo,
        changeState,
        todos,
        handleChange,
        addNewToDo,
        formState
    }
}