import { async } from "@firebase/util"
import { Action } from "history"
import {instance} from "../axiosConfig"
export const designer = {
    TOGGLE_ADD : 'TOGGLE_ADD',
    ADD_DESIGNER:  'ADD_DESIGNER',
    GET_ROLES: 'GET_ROLES',
    GET_DESIGNERS: 'GET_DESIGNERS',
    REMOVE_DESIGNER: 'REMOVE_DESIGNER',
    CURRENT_DESIGNER: 'CURRENT_DESIGNER',
    UDDATE_DESIGNER: 'UPDATE_DEDSIGNER',
    ACCESS_ROLE: 'ACCESS_ROLE',
    ALERT_DESIGNER_ADMIN: 'ALERT_DESIGNER_ADMIN'
}

//add designer toggle state
export const setSummitType = (state: {isShow?: Boolean, type?: string})=>{
    return {
        type: designer.TOGGLE_ADD,
        payload: state
    }
}
///set current designer
export const setCurrent = (data: any)=>(dispatch: any)=>{
    dispatch({type: designer.CURRENT_DESIGNER, payload: data})
}
///handle get designers
export const handleGetDesigners = ()=>async(dispatch:any)=>{
    try{
        const res = await instance.get('/designers/api/get_all_designers');
     
        dispatch({type: designer.GET_DESIGNERS, payload: res.data})
    }catch(err){
        console.log(err)
    }
}

///handle get roles
export const getRoles = ()=> async(dispatch:any)=>{
    try{
        const roles = await instance.get('/roles/api/get_roles');
        dispatch({type: designer.GET_ROLES, payload: roles.data})
        
    }catch(err){
        console.log(err)
    }
}

///handle add designer
export const handleAddDesigner = (payload:any)=> async(dispatch:any)=>{
    try{
        const res = await instance.post('/designers/api/add_designer', payload);
        dispatch({type: designer.ADD_DESIGNER, payload: res.data});
        dispatch({type: designer.ALERT_DESIGNER_ADMIN, payload: {messenger: 'Add successfully!!!!', code: 200}})
    }catch(err){
        dispatch({type: designer.ALERT_DESIGNER_ADMIN, payload: {messenger: 'Opp! Email alrealy existed', code: 404}})

    }
}

///handle add designer
export const handleUpdate = (payload:any)=> async(dispatch:any, getState:any)=>{
   
    try{
        const res = await instance.post('/designers/api/update_designer', payload);
        console.log(res.data);
        const getStates = getState();
        const designerData = getStates.designers.data;
        const clone = [...designerData];
        const respone = res.data
        var i:any;
        for(i in designerData){
            if(clone[i].id === respone.id){
                clone[i] = respone;
                break;
            }
        }
        dispatch({type: designer.UDDATE_DESIGNER, payload: clone})
        dispatch({type: designer.ALERT_DESIGNER_ADMIN, payload: {messenger: 'Update successfully!!!!', code: 200}})
    }catch(err){
        console.log(err);
        dispatch({type: designer.ALERT_DESIGNER_ADMIN, payload: {messenger: 'Opp! Something wrong, please try again', code: 404}})
    }
}


///handle remove
export const handleRenove = (id:string)=> async(dispatch:any, getState:any)=>{
    try{
        const res = await instance.delete(`/designers/api/remove_designer/${id}`);
        const getStates = getState();
        const designersList = getStates.designers.data;
        const result = designersList.filter((value:any)=> value.id !== id);
        dispatch({type: designer.REMOVE_DESIGNER, payload: result})
        dispatch({type: designer.ALERT_DESIGNER_ADMIN, payload: {messenger: 'Delete successfully!!!!', code: 200}})
    }catch(err){
        dispatch({type: designer.ALERT_DESIGNER_ADMIN, payload: {messenger: `Opp! Can't delete designer, please try again`, code: 404}})
    }
}


//ACCESS_ROLE access
export const checkAccessRole = (email: string)=>async(dispatch: any)=>{
    try{
        const res = await instance.get(`/designers/api/access_role/${email}`);

        return res.data

    }catch(err){
        console.log(err)
    }
}

