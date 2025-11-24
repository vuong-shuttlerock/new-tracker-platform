import {instance} from "../axiosConfig"
export const dashboard  = {
    GET_TOTAL_DESIGNERS: 'GET_TOTAL_DESIGNERS',
    GET_NUMNER_STATUS: 'GET_NUMNER_STATUS',
    GET_TOTAL_HOURS: 'GET_TOTAL_HOURS',
    GET_REVISIONS: 'GET_REVISIONS',
    GET_REVISONS_BY_TIME: 'GET_REVISON_BY_TIME',
    TOOGLE_SHOW_EXPORT_IMPORT_TASK: 'TOOGLE_SHOW_EXPORT_IMPORT_TASK',
}
export const getTotalDesigner = ()=>async (dispatch: any)=>{
    try{
        const res = await instance.get(`/overview/api/n_designers`);
       
        dispatch({type: dashboard.GET_TOTAL_DESIGNERS, payload: res.data});
    }catch(err){
      
    }
}

export const getLogsByDesigner = ()=>async (dispatch: any)=>{
    try{
        const res = await instance.get(`/overview/api/logs_by_designer`);
        dispatch({type: dashboard.GET_NUMNER_STATUS, payload: res.data});
    }catch(err){
       
    }
}

export const getCapacity = ()=>async (dispatch: any)=>{
    try{
        const res = await instance.get(`/overview/api/monthly_total_hours`);
        dispatch({type: dashboard.GET_TOTAL_HOURS, payload: res.data});
    }catch(err){
        
    }
}

export const getRevisions = ()=>async (dispatch: any)=>{
    try{
        const res = await instance.get(`/overview/api/revisions`);
        dispatch({type: dashboard.GET_REVISIONS, payload: res.data});
    }catch(err){
       
    }
}

export const getRevisionsByTimes = (start:string, end:string)=>async (dispatch: any)=>{
    console.log(start + "  "+ end)
    try{                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
        const res = await instance.get(`/overview/api/revisions_by_times/${start}/${end}`);
        dispatch({type: dashboard.GET_REVISONS_BY_TIME, payload: res.data});
    }catch(err){
       
    }
}
///TOOGLE_SHOW_EXPORT_IMPORT_TASK
export const setShowIEtask = (isShow: Boolean) => (dispatch: any)=>{
    dispatch({type: dashboard.TOOGLE_SHOW_EXPORT_IMPORT_TASK, payload: isShow});
  }

