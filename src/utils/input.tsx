import React, {useState} from "react";
import { Input } from 'antd';
export interface InputType{
    name: string,
    placeholder: string,
    onChange: (value:string, name: string)=>void
    value?: any,
    label?:String,
    regex?: String,
    refer?: any
}
const InputComponent = (props:InputType)=>{
    const {name, placeholder, onChange, value, label, refer} = props;
    const handleOnPressEnter = (e:any)=>{
        
    }
    const handleBlur = (e:any)=>{
        console.log(e.target.value)
    }
    return(
        <div className="text-start">
            {label && <label className="mb-1 block"> {label}</label>}
            <Input placeholder={placeholder} value={value} name={name}
            onBlur = {handleBlur} ref = {refer}
            onPressEnter = {handleOnPressEnter}
            onChange = {e => onChange(e.target.value, name)}/>
        </div>
    )
}
export default InputComponent