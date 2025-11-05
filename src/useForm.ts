import { useState, type ChangeEvent } from "react";

export function useForm<F extends Record<string, unknown>>(defaultValues: F) {
    const [formState, setFormState] = useState<F>(defaultValues);

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const fieldName = e.target.name;
        const fieldValue = e.target.value;
        setFormState((formSate) => ({ ...formSate, [fieldName]: fieldValue }))
    }

    function reset() {
        setFormState(defaultValues);
    }

    return { formState, handleChange, reset }
}
