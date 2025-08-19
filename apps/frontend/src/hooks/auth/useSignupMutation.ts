import { signup } from "@/api/auth"
import { useMutation } from "@tanstack/react-query"

const useSignupMutation = () => {
    return useMutation({
        mutationFn: (data: {email: string, password: string}) => signup(data)
    })
}

export default useSignupMutation