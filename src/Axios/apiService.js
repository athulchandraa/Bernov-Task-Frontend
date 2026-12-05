import axiosService from "./axiosService"

//Login User
export const registerUserAPI=async(data)=>{
    console.log(data);
    
    return await axiosService("POST",`/register`,data)
}

//Login User
export const LoginUserAPI=async(data)=>{
    return await axiosService("POST",`/login`,data)
}

//All Users
export const allUsersAPI=async()=>{
    return await axiosService("GET",`/all-employee`,{})
}


//Add Task
export const addTaskAPI=async(task)=>{
    return await axiosService("POST",`/add-task`,task)
}

//Get My Tasks
export const getMyTaskAPI=async(email)=>{
    console.log(email);
    
    return await axiosService("POST",`/get-task`,{email})
}

