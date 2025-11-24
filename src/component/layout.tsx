import React, {useEffect, useState} from 'react';
import Header from './header';
import lottie from "lottie-web";
import {Nav} from '../component'
import * as astro from '../pages/atro-fly.json'
import { useSelector, useDispatch} from 'react-redux';

import TrackingDate from '../component/logs/tarckingDate'
import {
  Outlet,
  useLocation
} from "react-router-dom";

export interface IAppProps {

}

export default function Layout (props: IAppProps) {


    const element = React.useRef<HTMLDivElement>(null);
    const location = useLocation();

    const isOverlay = useSelector((state: any)=> state.utils.isOverlay);
   
    useEffect(() => {
      if(element.current){

        lottie.loadAnimation({
          animationData: astro,
          container: element.current,
          loop: true
        });
      }
    }, []); // add this, it triggers this effect everytime element changes
  
  return (
    <>
    <Header/>
    {/* elements */}
    
        <div className='w-full h-screen absolute element'>
            <div className='fixed rounded-[50%] w-[18vw] h-[18vw] min-w-[200px] min-h-[200px] top-[20px] left-[-40px] md:-left-[90px] md:-top-[90px] bg-secondaryBg z-[-1] transition-all duration-200 md:transition-none'></div>
            <div className='rounded-[50%] w-[46vw] h-[46vw] fixed bg-secondaryBg z-[-1] -bottom-[16vh] md:-bottom-[30vh] -left-[5vh]  md:-left-[7vh] max-w-[800px] max-h-[800px]  min-w-[400px] min-h-[400px] transition-all duration-200 md:transition-none'></div>
            <div className='rounded-[50%] w-[16vw] h-[16vw] fixed bg-secondaryBg z-[-1] max-w-[400px] max-h-[400px]  min-h-[150px]  min-w-[150px] top-[200px] right-[20%] transition-all duration-200 md:transition-none'></div>
            <div className="autro-fly w-1/2 2xl:w-[45%]  fixed -right-60 2xl:-right-52 4xl:-right-72 bottom-0 none md:block z-[-1]" ref={element} ></div>
        </div>
            <TrackingDate/>
        <div className='main-content px-4 md:px-margin'>
            {location.pathname !== "/log" &&
                <Nav isShow = {isOverlay}/>
            }
            <Outlet />
        </div>
        {isOverlay &&
            <div className='overlay z-[90] bg-[#2b3034] bg-opacity-50 w-full h-full fixed top-0 left-0 xl:hidden'>
            </div>
        }
        
        
       
    </>
  );
}
