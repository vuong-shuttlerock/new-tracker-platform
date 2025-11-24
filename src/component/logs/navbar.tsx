import React, {useEffect, useState} from 'react';
import OverView from './overview';
import Missing from './missing';
import OrderForm from './orderForm';
import { init } from './interface';
import {useAppDispatch, useAppSelector} from "../../store/hook"
import { setMissingDateData } from '../../store/logs/action';
export interface IAppProps {
}

export default function Navbar (props: IAppProps) {
    const dispatch  = useAppDispatch()
    const logData = useAppSelector(state=> state.logs.data)
    const missingDates = useAppSelector(state => state.logs.missingDate)
    var date = new Date();
    var nDate = date.getDate();
    const isOverlay = useAppSelector((state: any)=> state.utils.isOverlay);
    useEffect(()=>{
        var store:number[] = Array.from({length: nDate}, (_, i) => i + 1)
     
       for(var log of logData){
        var edate = new Date(log.trackingDate);
        var logDate = edate.getDate()
        var index = store.indexOf(logDate)
        if(index >= 0){
            store.splice(index, 1)
        }
    }
    dispatch(setMissingDateData(store))
    }, [logData]);

    return (
        <>
            <div className={isOverlay? 'w-1/3 min-w-[90%] mb:w-[320px] 2xl-[400px] mb:min-w-0 p-margin shadow-md rounded max-h-max absolute mb:right-margin z-[9999] top-[193px] bg-secondaryBg xl:hidden' : 'w-[320px] 3xl:w-[400px] hidden xl:block h-screen relative ml-margin'}>
                <OrderForm/>
                <OverView data = {missingDates} date = {nDate}/>
                <Missing data = {missingDates}/>
            </div>
            
        </>
        
    );
}
