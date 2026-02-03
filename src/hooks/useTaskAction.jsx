import { useCallback } from 'react'

function useTaskAction(setTasks, inputRef   ) {
    const addTask = useCallback((task) => {
        setTasks((prev) => [...prev, task]);
        inputRef?.current?.focus();
    }, [setTasks, inputRef]);

    const deleteTask = useCallback((id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    }, [setTasks]);
    return {
        addTask,
        deleteTask,
    }
}

export default useTaskAction
