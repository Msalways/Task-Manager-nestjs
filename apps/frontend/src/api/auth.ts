import api from "@/api"


const signup = async (data:{email:string, password:string}) => {
    const response = await api.post('/auth/signup', data)
    return response
}

const login = async (data: { email: string, password: string }) => {
    const response = await api.post('/auth/login', data)
    return response
}

export {
    signup,
    login
}