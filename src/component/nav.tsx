import * as React from 'react';
import {NavLink } from "react-router-dom";
import { BsFillGrid1X2Fill } from "react-icons/bs";
import {FaUsers} from "react-icons/fa"
import {EditFilled} from '@ant-design/icons';
import { access } from 'fs';
export interface IAppProps {
    isShow: Boolean
}

export const Item = (props:any)=>{
    const {children, title, url, } = props;
   
    return(
        <NavLink
        to={`/${url}`}>
        {({ isActive }) => (
            <>
            <div className={isActive ? `flex items-center pt-2 pb-2 text-[#EBECFF] pl-margin cursor-pointer relative
                duration-300 transition-all before:transition-all before:duration-300 font-medium
                active:text-[#CCCDFC] before:content-[''] before:w-2 before:h-full before:bg-[#EBECFF]
                before:absolute before:inset-0 before:rounded-tr before:rounded-br` : `flex items-center pt-2
                pb-2 hover:text-[#EBECFF] text-[#CCCDFC] pl-margin cursor-pointer relative
                duration-300 transition-all`} >
            <div className="wrap w-7 flex justify-center ">
                {children}
            </div>
            <p className=' text-lg ml-3'>{title}</p>
        </div>
            </>
         
        )}
       
        </NavLink>
    )
   
}
const Nav =(props: IAppProps)=> {
    const {isShow} = props;
    const user:any = JSON.parse(localStorage.getItem('user')!)
  return (
    <div className={isShow? 'z-[99] w-[288px] bg-primaryBg h-[calc(100vh_-_210px)] rounded-md fixed': 'z-[60] w-[288px] bg-primaryBg h-[calc(100vh_-_210px)] rounded-md fixed hidden xl:block top-[192px] left-margin'}>
        <div className='flex justify-start flex-col items-start  mt-[20px]'>
        <Item title="Dashboard" url = "" >
            <BsFillGrid1X2Fill className='text-2xl'/>
        </Item>
        <Item title="Designers"  url = "designers">
            <FaUsers className='text-3xl'/>
        </Item>

       {user?.accessRole === "designer" &&
            <Item title="Log"  url = "log">
            <EditFilled className='text-[1.7rem]'/>
            </Item>
        }
        
        <Item title="Logs"  url = "logs">
            <EditFilled className='text-[1.7rem]'/>
        </Item>
        </div>
    </div>
  );
}
export default React.memo(Nav);