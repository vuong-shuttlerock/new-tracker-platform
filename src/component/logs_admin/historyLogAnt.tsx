import  React, {useState, useEffect} from 'react';
import {useAppSelector, useAppDispatch} from "../../store/hook"
import { Table, Popconfirm } from 'antd';
import { MinusCircleOutlined } from '@ant-design/icons';
import { handleGetDesignersLogs, setCurrent, setAction, handleRemoveDesignerLog} from '../../store/logsAdmin/action';
import type { ColumnsType, TableProps, } from 'antd/es/table';
import RangeTimePicker from '../../utils/rangeTimePicker';

export interface IAppProps {
}

export interface Log {
    designer: string,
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
   
    const logsData = useAppSelector(state => state.logsAdmin.data);

    const emails: string[] = []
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
            title: 'Designers',
            dataIndex: 'designer',
            filters: logsData.flatMap((value:any)=> {
                if(emails.indexOf(value.designer) < 0){
                    emails.push(value.designer)
                    return {value: value.designer, text:value.designer}
                }else{
                    return []
                }
            }),
            onFilter: (value: any, record) => record.designer === value,
            width: '30%',
           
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
        {
            //ellipsis: true, fix column style layout
            title: '',
            dataIndex: 'operation',
            onCell: (record, rowIndex) => {
                return {
                    onClick: (ev) => {
                        ev.stopPropagation()
                    },
                };
            },
            render: (_, record:any) =>
            
            <Popconfirm title="Sure to delete?" onConfirm={() => handleDelete(record.id)}>
                <MinusCircleOutlined  />
            </Popconfirm>
              
          },
        
      ];
      
      
    useEffect(()=>{
        const d =  new Date()
        const preDate = new Date(d.getFullYear(), d.getMonth(), 1)
        dispatch(handleGetDesignersLogs(preDate.toISOString(), d.toISOString()));
    }, [])
    //handle delete
    const handleDelete = (id:string)=>{
        dispatch(handleRemoveDesignerLog(id));
        dispatch(setCurrent({}));
    }

    //hanle update
    const handleUpdate = (e:any, record:any)=>{
      
        dispatch(setCurrent(record));
        dispatch(setAction({type: "Update"}))
    }

    const onChange: TableProps<Log>['onChange'] = (pagination, filters, sorter, extra) => {
      setPagination(pagination.pageSize)
    };
  return (
    <div> 
        <div className='flex flex-col justify-between mb-6 mb:flex-row '>
            <p className='text-2xl font-bold text-textColor text-start mb-margin'> History Logs</p>
            <RangeTimePicker FC= {handleGetDesignersLogs} />
        </div>
        
        <Table columns={columns} dataSource={logsData}  pagination={{ pageSize: pagination }} scroll={{ x: 700,}}  onChange={onChange}
        rowKey={'id'}
            onRow={(record, rowIndex) => {
                return {
                  onClick: event => {handleUpdate(event, record)}, //click row
                };
              }}
        />
      
       
       
    </div>
  );
}
