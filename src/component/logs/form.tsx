import React , {useEffect, useState} from "react";
import { getStatus } from '../../store/status/action';
import {handleGetOrderSheetList} from '../../store/logs/action';
import FormAnt from "./formSectionAnt";
import {useAppSelector, useAppDispatch} from "../../store/hook"
import {logs} from "../../store/logs/action"
import Alert from "../../utils/alert";
const FormReport = (props:any)=>{
    
    const dispatch = useAppDispatch();
    const alert = useAppSelector(state=> state.logs.alert);
    useEffect(()=>{
        dispatch(handleGetOrderSheetList());
        dispatch(getStatus());
    }, []);
    return (
        <>
            <Alert type = {logs.LOG_ALERT} alert = {alert}/>
            <div className="w-full p-4 md:p-9 bg-white grid gap-y-3 text-left border rounded-md md:min-w-[800px] overflow-x-auto">
                <FormAnt/>
          
            </div>
        </>
      
        
        
       
    )
}
export default FormReport