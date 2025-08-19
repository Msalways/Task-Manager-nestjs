import { login } from "@/api/auth"
import { useMutation } from "@tanstack/react-query"


const useLoginMutation = () => {
    return useMutation({
        mutationFn: async (data: { email: string, password: string }) => await login(data),
        // onSuccess: () => {
        //     window.location.href = '/Tasks'
        // }
    })
}

export default useLoginMutation