import React, {useEffect} from "react";
import Layout from "../component/layout";

import Visual from "../component/dashboard/visual";
import NavDashboard from "../component/dashboard/nav";
import Revison from "../component/dashboard/revision";

import Alert from "../utils/alert";
import {useAppSelector, useAppDispatch} from "../store/hook"
import {setShowIEtask} from "../store/dashboard/action"
import {MdDoubleArrow} from "react-icons/md"

const DashBoard = (props:any)=>{
    const dispatch = useAppDispatch()
    const isShowIE = useAppSelector((state:any)=> state.dashboard.isShowIE);
    const alert = useAppSelector(state=> state.googleSheet.alert);
    useEffect(()=>{
        dispatch(setShowIEtask(false))
    }, [])

    return (
        <>
            <div className='relative xl:flex '>
            {/* main area */}
                <div className='w-full 2xl:w-[calc(100%_-_288px_-_30px-_20%)]  xl:ml-[calc(288px_+_30px)] xl:w-[calc(100%_-_288px_-_30px)]'>
                    <Alert alert={alert} type = 'GOOGLE_SHEET_ALERT'/>
                    <Visual/>
                    <div className="2xl:hidden flex items-center group cursor-pointer py-1 pr-3 rounded hover:border relative max-w-max after:content-[''] after:w-full after:scale-x-0 after:transf after:h-full after:absolute after:bg-primaryBg after:z-[-1] hover:text-white after:transition-all after:duration-300 hover:after:scale-x-[100px] after:origin-left" onClick = {()=> dispatch(setShowIEtask(true))}>
                        <MdDoubleArrow className="text-3xl mr-2 text-primaryBg group-hover:text-white"/>
                        <p>Export/Import Task</p>
                    </div>
                    <Revison/>
                </div>
                {/* navbar area */}
                <div className={`${isShowIE? 'block' : 'hidden 2xl:block'} 2xl:w-[calc(20%_-_30px)] w-full max-w-[700px] z-[100] h-screen absolute left-1/2 top-0 -translate-x-1/2 2xl:ml-margin xl:-translate-x-[calc(50%_-_144px_-_30px)] 2xl:translate-x-0 2xl:relative 2xl:left-0`}>
                <NavDashboard/>
                </div>
            </div>
              {/* overlay */}
              {isShowIE &&
                <div className='overlay z-[90] bg-black bg-opacity-30 w-full h-full fixed top-0 left-0 2xl:hidden'>
                </div>
              }
              
        </>
    )
}
export default DashBoard