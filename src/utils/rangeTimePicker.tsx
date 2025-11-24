import { DatePicker, Space } from 'antd';
import type { DatePickerProps, RangePickerProps } from 'antd/es/date-picker';
import React from 'react';
import moment from 'moment';
import { useAppDispatch} from "../store/hook"
const { RangePicker } = DatePicker;



const dateFormat = 'YYYY-MM-DD';
const d =  new Date()
const preDate = new Date(d.getFullYear(), d.getMonth(), 1)
const RangeTimePicker = (props : any) => {
    const FC = props.FC;
    const dispatch = useAppDispatch();
    const onChange = (
        value: DatePickerProps['value'] | RangePickerProps['value'],
        dateString: [string, string] | string,
      ) => {
        const start = dateString[0].length > 1 ? dateString[0] : preDate.toISOString()
        const end = dateString[1].length > 1 ? dateString[1] : d.toISOString()
        dispatch(FC(start, end))
      };

    return(
        <div className='picker-range text-start' >
        {/* <span className='font-medium mr-3'> Select Time:</span> */}
            <RangePicker
            format={dateFormat}
            onChange={onChange}
            defaultValue={[moment(preDate, dateFormat), moment(d, dateFormat)]}
            />
        </div>
    )
};

export default RangeTimePicker;