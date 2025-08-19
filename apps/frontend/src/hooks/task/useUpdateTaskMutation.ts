import { updateTaskStatus } from "@/api/task"
import { useMutation, useQueryClient } from "@tanstack/react-query"


const useUpdateTaskStatusMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: async ({ id, status }: { id: string; status: string }) => await updateTaskStatus(id, status),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['list-tasks'] })
    })
}

export default useUpdateTaskStatusMutation