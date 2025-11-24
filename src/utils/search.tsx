import React ,{useMemo}from 'react';
import 'antd/dist/antd.css';
import { AudioOutlined } from '@ant-design/icons';
import { Input, Space } from 'antd';
const { Search } = Input;
const suffix = (
  <AudioOutlined
    style={{
      fontSize: 16,
      color: '#1890ff',
    }}
  />
);
const SearchComponent = (props:any) => {
  const {label, onSearch} = props

//   const onSearch = (value:string) => {
//     console.log('search:', value);
//   };
  
  return (
   <>
      <Search
        placeholder="input search text"
        onSearch={(value)=>onSearch(value)}
        style={{
          width: 200,
        }}
    />
 </>
  )
  
  }

;

export default SearchComponent;