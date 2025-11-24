import React from 'react';

import { DatePicker } from 'antd';
export interface IAppProps {
    onChange: any
   
}


const Date = (props: IAppProps) => {
    const {onChange} = props;
    return (
        <DatePicker onChange={onChange}/>
    )
}
export default Date;