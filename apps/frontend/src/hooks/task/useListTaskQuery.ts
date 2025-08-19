import { getTasks } from "@/api/task"
import { useQuery } from "@tanstack/react-query"


const useGetTaskQuery = () => {
    return useQuery({
        queryKey: ["list-tasks"],
        queryFn: async () => await getTasks()
    })
}

export default useGetTaskQuery