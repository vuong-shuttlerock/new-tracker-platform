import {instance} from "../axiosConfig"
import { createAsyncThunk } from '@reduxjs/toolkit';
import { async } from "@firebase/util";
import { Logger } from "sass";
import { values } from "lodash";
import { isIfStatement, ListFormat } from "typescript";
export const logs = {
    SEARCH: 'SEARCH_PROJECT_NAME',
    GET_ORDER_SHEET_LIST: 'GET_ORDER_SHEET_LIST',
    CURRENT: "CURRENT_LOG",
    NOTE: "MONITOR_NOTE",
    ADD_LOGS: "ADD_LOGS",
    GET_LOGS: "GET_LOGS",
    TRACKING_DATE: "TRACKING_DATE",
    UPDATE_LOG: "UPDATE_LOG",
    ACTION_LOG: "ACTION_LOG",
    LOG_ALERT: "LOG_ALERT",
    MISSING_LOGS_DATA: "MISSING_LOGS_DATA",
    GET_REGIONS: "GET_REGIONS",
    ADD_ORDER: "ADD_ORDER",
    TOOGLE_SHOW_ORDER_FORM: 'TOOGLE_SHOW_ORDER_FORM',
    LOADING: 'LOADING'
}


///handle search 
export const handleSearch = (param:string)=> async (dispatch:any)=>{
    console.log("handle search")
    try{
        const res = await instance.get(`/logs/api/search?project_name=${param}`);
        dispatch({type: logs.SEARCH, payload: res.data});
    }
    catch(err){
        console.log(err)
    };
  }

///handle get sheet list 
export const handleGetOrderSheetList = ()=> async (dispatch:any)=>{
    
    try{
        dispatch({type: logs.LOADING, payload: true});
        const res = await instance.get(`/logs/api/getSheetList`);
        dispatch({type: logs.GET_ORDER_SHEET_LIST, payload: res.data});
      
    }
    catch(err){
        console.log(err);
    }
    finally {
        dispatch({type: logs.LOADING, payload: false});
    }
    
  }

//handle toggle note
export const toogleNote = ()=> (dispatch:any, getState:any)=>{
    const getLogs = getState();
    var isNote = false
    for(var x of getLogs.logs.current){
        isNote = x.name.toLocaleLowerCase().trim() === "internal job" || x.note.length > 1;
        if(isNote){
            break;
        }
        
    }
    dispatch({type: logs.NOTE, payload: isNote})
   
}

//set type of action log SUMIT OR UPDATE
export const setAction = (payload: {type: string, id?: string})=>(dispatch:any)=>{
    dispatch({type: logs.ACTION_LOG, payload})
}
///set current logs
export const setCurrent = (payload:any)=> (dispatch:any)=>{
    dispatch({type: logs.CURRENT, payload})
  
}

///set tarcking date
export const setTrackingDate = (payload:any)=> (dispatch:any)=>{
    dispatch({type: logs.TRACKING_DATE, payload})
  
}
/////add logs
  export const handleAddLogsAnt = (payload: any)=> async (dispatch:any,  getState:any)=>{
    const getLogs = getState();
    //check if duplicate log date
    const logData = getLogs.logs.data;
    const trackingDate = getLogs.logs.trackingDate;
    try{
        for(var log of logData){
            if(new Date(log.trackingDate).getDate() === new Date(trackingDate).getDate()){
                throw "Opp, log already existed use update instead please"
            }
        }
        payload.trackingDate  = trackingDate;
        //caculate number of hours, number of project , createdAt for add action async to fontend without load from backend again
        //to sync
       
        const res = await instance.post(`/logs/api/add_log`, payload);
        //set created date
        dispatch({type: logs.ADD_LOGS, payload: res.data.payload});
        dispatch({type: logs.LOG_ALERT, payload: {messenger: "Successfully, thanks for your hard working", code: 200}})
    }
    catch(err){
        console.log(err);
        dispatch({type: logs.LOG_ALERT, payload: {messenger: "Opp! Something seem off please try againn", code: 404}})
    };
  }


export const handleUpdateLogsAnt = (payload: any)=> async (dispatch:any,  getState:any)=>{
    console.log("update action" + payload)
    try{
        const res = await instance.post(`/logs/api/update_log`, payload);
        const respone = res.data
        const getLogData = getState();
        const logData = getLogData.logs.data;
        const clone = [...logData];
        var i:any;
        for(i in logData){
            if(clone[i].id === respone.id){
                clone[i] = respone;
                console.log(respone)
                break;
            }
        }
        dispatch({type: logs.UPDATE_LOG, payload: clone});
        dispatch({type: logs.LOG_ALERT, payload: {messenger: "Updated successfully!!!!", code: 200}})
    }
    catch(err){
        console.log(err);
        dispatch({type: logs.LOG_ALERT, payload: {messenger: "Opp! Something seem off please try again", code: 404}})
    };
  }

export const handleGetLogs = ()=> async (dispatch:any)=>{

    try{
        const res = await instance.get(`/logs/api/get`);
        dispatch({type: logs.GET_LOGS, payload: res.data});
    }
    catch(err){
        console.log(err)
    };
    
  }
  export const setMissingDateData = (data: number[]) => (dispatch: any)=>{
    dispatch({type: logs.MISSING_LOGS_DATA, payload: data});
  }

export const getRegions = ()=> async(dispatch: any)=>{
    try{
        const res = await instance.get(`/regions/api/get_regions`);
        dispatch({type: logs.GET_REGIONS, payload: res.data});
    }catch(err){
        console.log(err)
    }
}

export const handleAddOrder = (payload:any)=> async(dispatch: any)=>{
    try{
        const res = await instance.post(`/logs/api/append_order`, payload);
        console.log(res.data)
        dispatch({type: logs.ADD_ORDER, payload: payload});
        dispatch({type: logs.LOG_ALERT, payload: {messenger: "Update succsessfully!", code: 200}})
    }catch(err){
        dispatch({type: logs.LOG_ALERT, payload: {messenger: "Opp! Something seem off please try again", code: 404}})
    }
}

///TOOGLE_SHOW_ORDER_FORM
export const setShowOrderForm = (isShow: Boolean) => (dispatch: any)=>{
    dispatch({type: logs.TOOGLE_SHOW_ORDER_FORM, payload: isShow});
  }

