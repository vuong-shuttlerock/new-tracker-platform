import {instance} from "../axiosConfig"

export const status = {
    GET: 'GET_STATUS',
}

//handble search use createAsyncThunk redux tookit

///handle search 
export const getStatus = ()=> async (dispatch:any)=>{

    try{
        const res = await instance.get(`/status/api/get_status`);
        dispatch({type: status.GET, payload: res.data});
    }
    catch(err){
        console.log(err)
    };
}

