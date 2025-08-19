import api from "@/api";


const postTasks = async (data: {
        name: string;
        description: string;
    }) => {
        const response = await api.post('/tasks', data)
        return response
}
    
const getTasks = async () => {
    const response = await api.get('/tasks')
    return response
}

const deleteTask = async (id: string) => {
    const response = await api.delete(`/tasks/${id}`)
    return response
}

const updateTaskStatus = async (id: string, status: string) => {
    const response = await api.patch(`/tasks/${id}`, { status })
    return response
}

export {
    postTasks,
    getTasks,
    deleteTask,
    updateTaskStatus
}