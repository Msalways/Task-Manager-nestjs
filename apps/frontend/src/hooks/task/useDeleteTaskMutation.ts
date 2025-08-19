import { deleteTask } from "@/api/task"
import { useMutation, useQueryClient } from "@tanstack/react-query"


const useDeleteTaskMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: async (id: string) => await deleteTask(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['list-tasks'] })
    })
}

export default useDeleteTaskMutation