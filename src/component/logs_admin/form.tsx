import React , {useEffect, useState} from "react";
import { getStatus } from '../../store/status/action';
import {handleGetOrderSheetList} from '../../store/logs/action';
import {getTotalDesigner} from '../../store/dashboard/action'
import FormAnt from "./formSectionAnt";
import {useAppSelector, useAppDispatch} from "../../store/hook"
import Alert from "../../utils/alert";
import { LOGS_ADMIN } from '../../store/logsAdmin/action';
const FormReport = (props:any)=>{
    const dispatch = useAppDispatch();
    const alert = useAppSelector(state=> state.logsAdmin.alert);
    useEffect(()=>{
        dispatch(handleGetOrderSheetList());
        dispatch(getStatus());
        dispatch(getTotalDesigner())
    }, []);
    return (
        <>
            <Alert type= {LOGS_ADMIN.ALERT} alert={alert}/>
            <div className="w-full p-4 md:p-9 bg-white grid gap-y-3 text-left border rounded-md md:min-w-[800px] overflow-x-auto">
                <FormAnt/>
          
            </div>
        </>

    )
}
export default FormReport