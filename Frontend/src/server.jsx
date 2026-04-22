import axios from "axios";

export async function createAccount(values){
    try{
        console.log(values);
        const response = await axios.post('http://localhost:3602/api/createAccount', values, {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
        });
        console.log(response.data);
        return response.data;
    }
    catch(error){
        if (error.response) {
            return error.response.data;  
        } else {
            return "Unexpected error occurred!";
        }
    }
}

export async function verifyCreateAccount(data){
    try{
        console.log(data);
        const response = await axios.post('http://localhost:3602/api/verifyCode', data, {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
        });
        console.log(response.data);
        return response.data;
    }
    catch(error){
        if (error.response) {
            return error.response.data;  
        } else {
            return "Unexpected error occurred!";
        }
    }
}

export async function LoginUser(data){
    try{
        console.log(data);
        const response = await axios.post('http://localhost:3602/api/login', data, {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
        });
        console.log(response.data);
        return response.data;
    }
    catch(error){
        if (error.response) {
            return error.response.data;  
        } else {
            return "Unexpected error occurred!";
        }
    }
}