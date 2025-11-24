import * as React from 'react';
import { TimePicker } from 'antd';
import moment from 'moment';
export interface IAppProps {
    onChange: any
    name: string,
    val: any,
    refer: React.RefObject<HTMLElement>
}

const format = 'HH:mm';
export default function HoursPicker (props: IAppProps) {
    const {name, onChange, val, refer} = props
    var date = new Date();
    return (
        <TimePicker ref = {refer} defaultValue={moment(date, format)} format={format} onChange={(data)=>onChange(data, name)} value = {moment(val)}/>
    );
}
