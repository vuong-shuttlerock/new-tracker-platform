import  React, {useState, useEffect} from 'react';
import {useAppSelector, useAppDispatch} from "../../store/hook"
import { Table, } from 'antd';
import {handleGetLogs, setCurrent, toogleNote, setAction, setTrackingDate} from '../../store/logs/action'
import type { ColumnsType, TableProps, } from 'antd/es/table';
import TrackingDate from './tarckingDate';

export interface IAppProps {
}

export interface Log {
    id: string
    hours: Number,
    numberOfProject: Number,
    createdAt: Date,
    trackingDate: Date,
   
}
const dateOptions:any = {  year: 'numeric', month: 'short', day: 'numeric' };
export default function HistoryLogAnt (props: IAppProps) {
    const dispatch = useAppDispatch();
    const [pagination, setPagination] = useState<any>(10)
    //get data from redux store
   
    const logsData = useAppSelector(state => state.logs.data);


    const columns: ColumnsType<Log> = [
        {
            title: '#',
            dataIndex: "id",
            render: (item, record, index) => (index +1).toString().padStart(2, "0"),
            
        },
        {
            title: 'Tracking Date',
            dataIndex: 'trackingDate',
            render: (item, record, index) => new Date(item).toLocaleDateString('en-US',dateOptions),
            filters: logsData.map((value:any)=> ({value: value.trackingDate, text: new Date(value.trackingDate).toDateString()})),
            onFilter: (value: any, record) => record.trackingDate === value,
            width: '30%',
            sorter: (a:any, b:any) => new Date(a.trackingDate).getDate() - new Date (b.trackingDate).getDate(),
          },
        {
            title: 'Created Date',
            dataIndex: 'createdAt',
            width: '30%',
            render: (item, record, index) => new Date(item).toLocaleDateString('en-US',dateOptions),
        },
        {
            title: 'Number of Project',
            dataIndex: 'numberOfProjects',
            width: '20%',
            sorter: (a:any, b:any) => a.numberOfProject - b.numberOfProject,
        },
        {
            title: 'Hours',
            dataIndex: 'hours',
            width: '20%',
            sorter: (a:any, b:any) => a.hours - b.hours,
        },
      ];
      
      
      useEffect(()=>{
        dispatch(handleGetLogs());
       
    }, [])
    //handle delete


    //hanle update
    const handleUpdate = (e:any, record:any)=>{
        dispatch(setCurrent(record));
        dispatch(setAction({type: "Update", id: record.id}))
        dispatch(setTrackingDate(record.trackingDate))
    }

    const onChange: TableProps<Log>['onChange'] = (pagination, filters, sorter, extra) => {
   
      setPagination(pagination.pageSize)
    };
  return (
    <div>       
        <Table columns={columns} dataSource={logsData}  pagination={{ pageSize: pagination }} scroll={{ x: 700,}}  onChange={onChange}
        rowKey={record=>record.id}
            onRow={(record, rowIndex) => {
                return {
                  onClick: event => {handleUpdate(event, record)}, //click row
                
                };
              }}
        />
      
       
       
    </div>
  );
}
