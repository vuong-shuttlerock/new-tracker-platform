import React, {useEffect} from 'react';
import { setCurrent , setSummitType} from '../store/deigners/action';
import List from '../component/designers/list';
//import Alert from '../component/designers/alert';
import Alert from '../utils/alert';
import {useAppSelector, useAppDispatch} from "../store/hook"
import DesignerForm from '../component/designers/form';
export interface IAppProps {
}

export default function Designers (props: IAppProps) {
    const dispatch = useAppDispatch();
    /////reset all designser values;
    const alert = useAppSelector(state=> state.designers.alert);
    useEffect(()=>{
        dispatch(setCurrent({}))
        dispatch(setSummitType({type: "add", isShow: false}))
    }, [])
  const sumnitType = useAppSelector((state:any)=> state.designers.submitType)
  return (
    <>
        <div className=' xl:flex  relative'>
            {/* main area */}
            <div className='w-full 2xl:w-[calc(100%_-_288px_-_30px-_20%)]  xl:ml-[calc(288px_+_30px)] xl:w-[calc(100%_-_288px)]'>
                <Alert alert={alert} type='ALERT_DESIGNER_ADMIN'/>
                <List/>
            </div>
            {/* navbar area */}
            <div className={sumnitType.isShow ? 
            '2xl:w-[calc(20%_-_30px)] 2xl:h-screen 2xl:relative 2xl:ml-[30px] 2xl:top-auto 2xl:left-auto 2xl:translate-x-0 z-[90] top-0 absolute w-[90%] max-w-[500px] -translate-x-1/2 left-1/2 xl:left-[calc(50%_-_288px_-_60px)] xl:translate-x-1/2':
            'hidden 2xl:w-[calc(20%_-_30px)] 2xl:h-screen  2xl:relative 2xl:ml-[30px] 2xl:top-auto 2xl:left-auto 2xl:translate-x-0 z-[90] 2xl:block'}>
                {/* <Form isFull={true}/> */}
              
                <DesignerForm />
            </div>
        </div>
        {/* overlay */}
        {sumnitType.isShow  &&
              
            <div className='overlay z-99 bg-black bg-opacity-30 w-full h-full absolute top-0 left-0 2xl:hidden'>
            </div>
        }
        
    </>
    
  );
}
