import { async } from "@firebase/util";
import {instance} from "../axiosConfig"

export const orders = {

    GET_REGIONS: "GET_REGIONS",
    ADD_ORDER: "ADD_ORDER"
}

export const getRegions = ()=> async(dispatch: any)=>{
    try{
        const res = await instance.get(`/regions/api/get_regions`);
        dispatch({type: orders.GET_REGIONS, payload: res.data});
    }catch(err){
        console.log(err)
    }
}

