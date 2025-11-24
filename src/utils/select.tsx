import React, {useState}  from 'react';
import 'antd/dist/antd.css';

import { Select } from 'antd';
const { Option } = Select;

const SelectSearch = (props:any) => {
  const {onChange, isWFull, focusState, data, onSearch, isSheetData, value, name, refer, require,} = props;
  //isSheetData has value ["project name", "region", "number og"]
   const [status, setStatus] = useState<"" | "warning" | "error" | undefined>("");
   const handleOnBlur = (e:any)=>{
        console.log(e.target.value)
        if(require){
            (e.target.value.length < 1 ||  value[0].length < 1) ? setStatus("error") :  setStatus("")
        }
   }
  return (
    <div className=' flex justify-items-start'>
        <Select className={isWFull? 'w-full mb-3 rounded-md' :'w-full rounded-md'}
            autoFocus = {focusState}
            showSearch
            placeholder="Select a person"
            optionFilterProp="children"
            onChange={(val)=> isSheetData ? onChange(JSON.parse(val)) : onChange(val, name)}
            onSearch={onSearch}
            value= {value}
            status = {status}
            ref={refer}
            onBlur = {handleOnBlur}
            filterOption={(input, option:any) => option.children.toLowerCase().includes(input.toLowerCase())}
        >
            {data.map((val:any, key:number)=>
              <Option
                    value={isSheetData ? JSON.stringify(val): val.name} key={key}>
                    {isSheetData ? val[0]: val.name}
              </Option>
            )}
        </Select>
  </div>
  )
  
  }

;

export default SelectSearch;