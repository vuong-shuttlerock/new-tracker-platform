import  React, {useState, useEffect} from 'react';
import SearchComponent from '../../utils/search';
import {useAppSelector, useAppDispatch} from "../../store/hook"
import {setSummitType, handleGetDesigners, handleRenove, setCurrent} from '../../store/deigners/action'
import { MinusCircleOutlined } from '@ant-design/icons';
import { Table, Popconfirm } from 'antd';
import type { ColumnsType, TableProps, } from 'antd/es/table';
import { Designer } from './interface';
export interface IAppProps {
}

export default function List (props: IAppProps) {
    const dispatch = useAppDispatch();
    //get data from redux store
   const [pagination, setPagination] = useState<any>(10)
    const designersData = useAppSelector(state => state.designers.data);


    const columns: ColumnsType<Designer> = [
        {
            title: '#',
            dataIndex: "id",
            render: (item, record, index) => (index +1).toString().padStart(2, "0"),
            
        },
        {
            title: 'Name',
            dataIndex: 'name',
            filters: designersData.map((value:any)=> ({value: value.name, text: value.name})),
            onFilter: (value: any, record) => record.name.startsWith(value),
            filterSearch: true,
            width: '14%',
          },
        {
            title: 'Email',
            dataIndex: 'email'
        },

        {
            title: 'SRC_ID',
            dataIndex: 'src_id'
        },
        {
            title: 'Role',
            dataIndex: 'role',
            render: (item, record, index) => record.role 

        },
        {
            title: 'Access Role',
            dataIndex: 'access_role'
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
            designersData.length >= 1 ? (
                <Popconfirm title="Sure to delete?" onConfirm={() => handleDelete(record.id)}>
                  <MinusCircleOutlined  />
                </Popconfirm>
              ) : null,
          },
        
       
      ];
      
      
    useEffect(()=>{
        dispatch(handleGetDesigners());
    }, [])
    //handle delete
    const handleDelete = (id:string)=>{
        dispatch(handleRenove(id))
        dispatch(setCurrent({}))
       
    }

    //hanle update
    const handleUpdate = (e:any, record:any)=>{

        dispatch(setSummitType({isShow: true, type: 'update'}))
        dispatch(setCurrent(record))
        
       
    }
    const handleAdd = ()=>{
        dispatch(setSummitType({type: "add", isShow: true}))
        dispatch(setCurrent({}))
    }
    const onChange: TableProps<Designer>['onChange'] = (pagination, filters, sorter, extra) => {
        console.log('params', pagination, filters, sorter, extra);
        setPagination(pagination.pageSize)
      };
  return (
    <div>
        <button className='button block 2xl:hidden !mb-5 md:mb-0 float-right ' 
            onClick={handleAdd}> + Add Designer</button>
        <Table columns={columns} dataSource={designersData} onChange={onChange} 
        rowKey={record=>record._id}
        scroll={{ x: 700,}}  pagination={{ pageSize: pagination }}
             onRow={(record, rowIndex) => {
                return {
                  onClick: event => {handleUpdate(event, record)}, // click row
                
                };
              }}
        />
      
       
       
    </div>
  );
}
