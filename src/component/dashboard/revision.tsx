import React, { useState, useEffect} from 'react';
import {useAppDispatch, useAppSelector} from "../../store/hook"
import {getRevisions} from "../../store/dashboard/action"
import SearchComponent from '../../utils/search';
import { Table, } from 'antd';
import type { ColumnsType, TableProps, } from 'antd/es/table';
import { useDispatch } from 'react-redux';
import {getRevisionsByTimes} from '../../store/dashboard/action'
import RangeTimePicker from '../../utils/rangeTimePicker';
export interface IAppProps {
}

export interface Log {
    _id: any,
    hours: Number,
    numberOfProject: Number,
    createdAt: Date,
    trackingDate: Date,
   
}

export default function Revison (props: IAppProps) {
    const dispatch = useAppDispatch();
    const [regions, setRegion] = useState<any>([])
    //const [regions, setRegions] = useState([])
    useEffect(()=>{
        dispatch(getRevisions());
    }, []);

    const revisionData :any= useAppSelector(state => state.dashboard.revisions);

    //get uniqe region
    useEffect(()=>{
        var temp = revisionData.map((value:any)=> value._id.region);
        setRegion(Array.from(new Set(temp)))
    },[revisionData])
   

    const columns: ColumnsType<Log> = [
        {
            title: '#',
            dataIndex: "_id",
            render: (item, record, index) => (index +1).toString().padStart(2, "0"),
            
        },
        {
            title: 'Project Name',
            dataIndex: '_id',
            render: (item, record, index) => item.name,
            filters: revisionData.map((value:any)=> ({value: value._id.name, text:value._id.name})),
            onFilter: (value: any, record:any) => record._id.name === value,

          },
        {
            title: 'Region',
            dataIndex: '_id',
            render: (item, record, index) => item.region,
            filters: regions.map((value:any) =>  ({value: value, text:value})
                ),
            onFilter: (value: any, record:any) => record._id.region === value,
        },
        {
            title: 'Revison Hours',
            dataIndex: 'revisionHours',
            sorter: (a:any, b:any) => a.revisionHours - b.revisionHours,
        },
        {
            title: 'Working Hours',
            dataIndex: 'workingHours',
            sorter: (a:any, b:any) => a.workingHours - b.workingHours,
        },
        {
            title: '%',
            dataIndex: 'revisionHours',
            render: (item, record:any, index) => (record.revisionHours / record.workingHours).toFixed(2),
            width: '20%',
            sorter: (a:any, b:any) => (a.revisionHours / a.workingHours) - (b.revisionHours / b.workingHours),
        },
      ];
      
  return (
    <div className='mt-[40px]'>
        <div className='flex flex-col mb:flex-row justify-between mb-6'>
            <p className='text-2xl font-bold text-textColor text-start mb-margin'> Top 10 revisons</p>
            <RangeTimePicker FC = {getRevisionsByTimes}/>
        </div>
           
            <Table columns={columns} dataSource={revisionData}  pagination={{ pageSize: 10 }} scroll={{ x: 700,}} 
              rowKey={record => record._id.name}/>

    </div>
  );
}
