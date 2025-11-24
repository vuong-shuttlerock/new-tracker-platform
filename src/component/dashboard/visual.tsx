import React, {useEffect, useState} from 'react';
import {useAppDispatch,  useAppSelector} from "../../store/hook"
import {getTotalDesigner, getLogsByDesigner, getCapacity} from "../../store/dashboard/action"
import {countWeekdays} from "../../utils/times"
import Card from './card';
export interface IAppProps {
}


export default function Visual (props: IAppProps) {
    const dispatch = useAppDispatch()
    const designers = useAppSelector(state=>state.dashboard.totalDesigner)
    const [showMissing, setShowMissing] = useState([])
    const status = useAppSelector(state=>state.dashboard.status)  || []; 
    const totalHours = useAppSelector(state=>state.dashboard.totalHours);
    const nDate = new Date().getDate();
    const [capacity, setCapacity] = useState(0)
    const [completed, setCompleted] = useState<string[]>([])
    //fetch first data
    useEffect(()=>{
        dispatch(getTotalDesigner());
        dispatch(getLogsByDesigner());
        dispatch(getCapacity());
    }, []);

    ///get completed missing number
    useEffect(()=>{
        var fullfill:string[] = []
        for(var designer of status){
            if(designer.totalLogs >=  nDate){
                fullfill.push(designer._id)
            }
        }
    
        setCompleted(fullfill)
    }, [status])

    const handleShowDesignersMissing = ()=>{
        let result = designers.filter((val:any) => !completed.some((val2: any) => val.email === val2));
        setShowMissing(result)
    }

    useEffect(()=>{
        setCapacity(()=> Math.round(totalHours/(countWeekdays()*24)*100))
    }, [totalHours])
   

  return (
    <div className='mb-margin'>
        <div className=' relative cards-visual-dashboard'>
            <Card bg="bg-[#ffffff]" color="text-[#40427B]" title="Total Designers" number = {designers?.length}/>
            <Card bg="bg-[#0FA94D]" color="text-white" title="Completed" number = {completed.length}/>
            <Card  bg="bg-red-400" color="text-white" title="Missing" subData = {showMissing} number = {designers?.length - completed.length} onClick = {handleShowDesignersMissing}/>
            <Card  bg="bg-[#0E99E8]" color="text-white" title="Capacity" number = {capacity} unit="%"/> 
        </div>  
    </div>
  );
}
