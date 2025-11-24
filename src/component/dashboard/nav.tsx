import  React, {useState, useRef} from 'react';
import { useAppDispatch} from "../../store/hook"
import { exportToMainSheet, handleAddLink } from '../../store/connectGoogleSheet/action';
import {setShowIEtask} from "../../store/dashboard/action"
import  {BiExport} from 'react-icons/bi'
import {BiLinkAlt} from 'react-icons/bi'

export interface IAppProps {
}

export default function NavDashboard (props: IAppProps) {
  const dispatch = useAppDispatch();

  const [isInvalid, setValid] = useState(false)
  const url = useRef<any>(null)

  const handleOnKeyPress = (e:any)=>{
    if(e.key === 'Enter' || e.keyCode === 13){
        const regex = /docs\.google\.com\/spreadsheets/gi;
        const result = regex.test(e.target.value);
        if(result){
            dispatch(handleAddLink(e.target.value))
            setValid(false)
        }else{
            setValid(true)
        }
        url.current.value = ""
      }
  }
  return (
    <div className='w-full bg-white p-6 border rounded-xl'>
        
        <div className='p-5 bg-primaryBg text-white text-left rounded-md'>
            <div className='flex items-center mb-3'>
              <BiLinkAlt className='text-2xl mr-2'/>
              <p > Order In link</p>
            </div>
           
            <input type="text" onKeyPress={handleOnKeyPress} name= "link" ref= {url}
            className=' rounded-sm w-full bg-[#CCCDFC] outline-none bg-opacity-20 pt-1 pb-1 border-b pl-2 border-[#CCCDFC] color-[#CCCDFC]' placeholder='Enter Here'>
            </input>
            {
              isInvalid &&
              <p className='text-red-400 text-sm mt-1'> Invalid google sheet url</p>

            }
        </div>
            <div className='flex'>
            <button className='button mt-5 text-left flex items-center group' onClick={()=>dispatch(exportToMainSheet())}>
                <BiExport className='text-2xl mr-2'/>
                <p className='font-[500]'> Export</p>
            </button>
            <button className='button mt-5 text-left items-center group ml-3 2xl:hidden' onClick={()=>dispatch(setShowIEtask(false))}>
                <p className='font-[500]'> Close</p>
            </button>
        </div>
       
    </div>
  );
}
