export const BASE_URL = "https://todoapp-oxnq.onrender.com"

export const API_PATHS = {
    AUTH : {
        LOGIN : "/login",
        SIGNUP : "/register",
        GET_USER_INFO:"/getUserInfo"
    },
    TASK : {
        ADD :"/add",
        UPDATE :(id)=>`/update/${id}`,
        DELETE :(id)=>`/delete/${id}`,
        GET_ALL : "/getAll",
    }
}

