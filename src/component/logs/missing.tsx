import  React, {useState, useEffect} from 'react';
import {useAppDispatch,  useAppSelector} from "../../store/hook"
import { setTrackingDate, setAction, setCurrent} from '../../store/logs/action';
export interface IAppProps {
    data: any
}

export default function Missing (props: IAppProps) {
    const [activeDate, setActiveDate]  = useState<Number>();
    const trackingDate = useAppSelector((state)=> state.logs.trackingDate)
    const dispatch = useAppDispatch();
    const {data} = props

    //in case update project !== missing date should no set css style
    useEffect(()=>{
        setActiveDate(new Date(trackingDate).getDate())
    }, [trackingDate]);
   
    const handleAddNewLog = ( ndate:number)=>{
        setActiveDate(ndate);
        const date = new Date();
        var newTrackingDate = new Date(`${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2, "0")}-${ndate}`);
        dispatch(setTrackingDate(newTrackingDate))
        dispatch(setAction({type: "Submit"}))
        dispatch(setCurrent({}))
    }
  
    return(
        <div className={data.length >0 ?'flex w-full p-6 md:p-9 justify-center items-center bg-white rounded border mt-4' : 'hidden'}>
            <div className="missing grid grid-cols-4  xl:grid-cols-6 3xl:grid-cols-8 gap-2">
                {data.map((val:any, key:number)=>
                    <div className='inline-block cursor-pointer' key={key} onClick = {()=>handleAddNewLog(val)}>
                        
                        <div className={(activeDate === val) ? 'w-8 h-8  rounded text-white border bg-red-400 flex items-center justify-center'
                         : 'w-8 h-8  rounded text-red-400 border border-red-400 flex items-center justify-center hover:bg-red-400 hover:text-white'}> {val}</div>
                    </div>
                )}
            </div>
        </div>
    )
  
}
