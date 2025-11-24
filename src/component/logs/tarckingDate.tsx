import React, { useEffect, useState } from 'react';
import {useAppSelector, useAppDispatch} from "../../store/hook"
import {setTrackingDate} from '../../store/logs/action';
import {FaBars} from "react-icons/fa"
import {FaAlignLeft} from "react-icons/fa"
import {showOverlay} from '../../store/utils/action'
export interface IAppProps {
}
const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
export default function TrackingDate (props: IAppProps) {
    const dispatch = useAppDispatch()
    const user = JSON.parse(localStorage.getItem('user')!);
    const trackingDate = useAppSelector((state:any)=>state.logs.trackingDate)
    const missingDate = useAppSelector((state:any)=>state.logs.missingDate);
    const action = useAppSelector((state:any)=>state.logs.action);
    const isOverlay = useAppSelector((state: any)=> state.utils.isOverlay);
    const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('user')!))

    ///handle catch add duplicate now() date
    // useEffect(()=>{
    //     for(var log of logData){
    //         if(new Date(log.trackingDate).getDate() === new Date().getDate()){
    //             dispatch(setTrackingDate(""));
    //             break;
    //         }
    //     }
    // }, [logData])
    return (
        userInfo && 
        <div className='date z-[99] relative ml-[15px] mb:ml-margin mb:mt-[130px] mt-[90px] mb-margin flex justify-start items-center'>
            {!isOverlay && 
                <FaBars className='text-3xl mr-3 xl:hidden min-w-[24px]' onClick={()=>{dispatch(showOverlay(true))}}/>
            }
            {isOverlay && 
           
                <FaAlignLeft className='text-3xl font-medium mr-3 xl:hidden min-w-[40px]' onClick={()=>{dispatch(showOverlay(false))}}/>
            }
            <div>
                <h1 className=' text-start font-bold text-[1.4rem] mb:text-2xl'> {
                     ( userInfo.role === "admin" || userInfo.role === "editor") ? new Date().toLocaleDateString("en-US", options) :
                (missingDate.indexOf(new Date(trackingDate).getDate()) >=0 ) || action.type.toLowerCase() === "update"? 
                    new Date(trackingDate).toLocaleDateString("en-US", options): 
                    missingDate.length > 0 ? `Hey ${user.displayName}, don't forget to fill up the missing dates! 👉️` : "Out of the space"
                } </h1>    
            </div>
        </div>
       
    );
}
