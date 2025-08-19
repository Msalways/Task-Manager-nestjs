import { postTasks } from "@/api/task"
import { useMutation, useQueryClient } from "@tanstack/react-query"


const useTaskPostMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: async (data: { name: string, description: string }) => await postTasks(data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['list-tasks'] })
    })
}

export default useTaskPostMutation