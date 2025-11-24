import {instance} from "../axiosConfig"
export const AUTH  = {
   SIGNIN: 'SIGNIN'
}

export const verifySignIn = (email: string)=>async (dispatch: any)=>{
    try{
        const res = await instance.post(`/auth/signin`, {email});
        return res.data
        //dispatch({type: AUTH.SIGNIN, payload: res.data});
    }catch(err){
        console.log(err)
    }
}

