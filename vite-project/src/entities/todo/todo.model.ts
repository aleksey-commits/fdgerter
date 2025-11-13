export interface ITodo {
    id: number,
    title: string,
    status: boolean
}

export interface ItodoProps extends ITodo {
    setStatus: () => void
    deleteTodo: () => void 
}