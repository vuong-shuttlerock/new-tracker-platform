import {instance} from "../axiosConfig"
import {logs} from "../logs/action"
export const LOGS_ADMIN = {
    GET_LOGS: "GET_LOGS_ADMIN",
    ADD_DESIGNER_LOGS: "ADD_DESIGNERS_LOGS",
    ALERT: "ALERT_DESIGNERS_LOGS",
    CURRENT: "CURRENT_DESIGNERS_LOGS",
    ACTION_LOG: "ACTION_DESIGNERS_LOGS",
    UPDATE_LOG: "UPDATE_DESIGNERS_LOGS",
    REMOVE_LOG: "REMOVE_DESIGNERS_LOGS",
    TOOGLE_SHOW_ORDER_FORM: "TOOGLE_SHOW_DESIGNER_ORDER_FORM"
}


export const handleGetDesignersLogs = (start:string, end:string)=> async (dispatch:any)=>{
    try{
        const res = await instance.get(`/logs/api/get-designers-logs/${start}/${end}`);
        dispatch({type: LOGS_ADMIN.GET_LOGS, payload: res.data});
    }
    catch(err){
        console.log(err)
    };
    
}
///set action
export const setAction = (payload: {type: string})=>(dispatch:any)=>{
    dispatch({type: LOGS_ADMIN.ACTION_LOG, payload})
}
///set current logs
export const setCurrent = (payload:any)=> (dispatch:any)=>{
    dispatch({type: LOGS_ADMIN.CURRENT, payload})
}
/////add logs
export const handleAddDesinerLogs = (payload: any)=> async (dispatch:any,  getState:any)=>{
    
    try{

        const res = await instance.post(`/logs/api/add_desiger_logs`, payload);
        //set created date
        dispatch({type: LOGS_ADMIN.ADD_DESIGNER_LOGS, payload: res.data.payload});
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Add designer log successfully", code: 200}})
    }
    catch(err){
        console.log(err);
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Opp! Log Existed", code: 404}})
    };
  }
  
/////update logs
export const handleUpdateDesinerLogs = (payload: any)=> async (dispatch:any,  getState:any)=>{

    try{
        const res = await instance.post(`/logs/api/update_desiger_logs`, payload);
        const respone = res.data;
        const getLogData = getState();
        const logData = getLogData.logsAdmin.data;
        const clone = [...logData];
        var i:any;
        for(i in logData){
            if(clone[i].id === respone.id){
                clone[i] = respone;
                console.log(respone)
                break;
            }
        }
        //set created date
        dispatch({type: LOGS_ADMIN.UPDATE_LOG, payload: clone});
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Update designer log successfully", code: 200}})
    }
    catch(err){
        console.log(err);
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Opp! Something off please try again", code: 404}})
    };
}


export const handleAddOrder = (payload:any)=> async(dispatch: any)=>{
    try{
        const res = await instance.post(`/logs/api/append_order`, payload);
        console.log(res.data)
        dispatch({type: logs.ADD_ORDER, payload: payload});
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Update succsessfully!", code: 200}})
    }catch(err){
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Opp! Something seem off please try again", code: 404}})
    }
}

////handle remove designer logs
export const handleRemoveDesignerLog = (id:string)=> async(dispatch: any, getState:any)=>{
    try{
        const res = await instance.delete(`/logs/api/remove_desiger_logs/${id}`);
        const getStates = getState();
        const logsList = getStates.logsAdmin.data;
        
        const result = logsList.filter((value:any)=> value.id !== id);
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Delete succsessfully!", code: 200}})
        dispatch({type: LOGS_ADMIN.REMOVE_LOG, payload: result})
        
    }catch(err){
        dispatch({type: LOGS_ADMIN.ALERT, payload: {messenger: "Opp! Something seem off please try again", code: 404}})
    }
}

///TOOGLE_SHOW_ORDER_FORM
export const setShowOrderForm = (isShow: Boolean) => (dispatch: any)=>{
    dispatch({type: LOGS_ADMIN.TOOGLE_SHOW_ORDER_FORM, payload: isShow});
}
