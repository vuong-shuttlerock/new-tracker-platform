import  React, {useEffect, useState, useCallback} from 'react';
import {getRoles, handleAddDesigner, setSummitType, setCurrent, handleUpdate} from '../../store/deigners/action'
import {useAppSelector, useAppDispatch} from "../../store/hook"
import { Button, Form, Input, InputNumber,  Select, AutoComplete,} from 'antd';

export interface IAppProps {
    layout? : LayoutType
}
const { Option } = Select;
type LayoutType = Parameters<typeof Form>[0]['layout'];

export default function DesignerForm (props: IAppProps) {
    const dispatch = useAppDispatch()

    const [emailOptions, setEmailOption] = useState<any>([]);
    const [form] = Form.useForm();
    //get data from redux store
    const roles = useAppSelector(state=> state.designers.roles)
    const current = useAppSelector(state=> state.designers.current)
    const submitType = useAppSelector(state=> state.designers.submitType)
    //handle onfinish
    const onFinish = (values: any) => {
        if(submitType.type === "add"){
            console.log(values)
            dispatch(handleAddDesigner(values));
        }else{
            values.id = current.id;
            dispatch(handleUpdate(values))
        }
        dispatch(setSummitType({isShow: false}));
        form.resetFields();
        dispatch(setCurrent({}))
    };
      

  ///ahandle add prefix @shuttlerock to email input
  const onEmailChange = (value:string)=>{
    let res: string[] = [];
    
    if (!value) {
        setEmailOption([]);
      } else {
        var result = value.replace(/@shuttlerock.com/gi, "").trim();
        res = ['@shuttlerock.com'].map(domain => `${result}${domain}`);
      }
    setEmailOption(res)
  }

    //get roles data

    useEffect(()=>{
       
        dispatch(getRoles());
        
    }, [])

    //update form data each current change
    useEffect(()=>{
        form.setFieldsValue(current);
    }, [current])

    const handleCancle = (e:any)=>{
      e.preventDefault();
      dispatch(setSummitType({isShow: false, type: 'add'}))
      form.resetFields();
      dispatch(setCurrent({}))
    }
    const emailDomain = emailOptions.map((email:any, ) => (
       {
        label: email,
        value: email,
       }
    ));
  return (
    <div className='w-full bg-white rounded-md border p-8 form'>
        <Form  form={form} name="designer" onFinish={onFinish} layout={'vertical'} scrollToFirstError>
            {/* name */}
            <Form.Item name='name' label="Name" 
                rules={[
                {
                    required: true,
                    message: `Please input designer's name`,
                },
                ]}
            >
                <Input />
            </Form.Item>

            {/* email */}
            <Form.Item
                name="email"
                label="E-mail"
                rules={[
                {
                    pattern: /^[A-Za-z][A-Za-z0-9\.]+(@shuttlerock.com)$/,
                    message: 'The input is not valid E-mail!',
                },
                {
                    required: true,
                    message: 'Please input your E-mail!',
                },
                ]}
            >
                <AutoComplete options={emailDomain} onChange={onEmailChange} placeholder="website">
                    <Input />
                </AutoComplete>
                
            </Form.Item>

            {/* role */}
            <Form.Item
                name="role"
                label="Role"
                rules={[
                {
                    required: true,
                    message: 'Please select Role!',
                },
                ]}
            >
                <Select placeholder="select role">
                    {roles.map((value:any, key:number)=>
                        <Option value={value.name} key={key}>{value.name}</Option>
                    )}
                   
                </Select>
            </Form.Item>
            
            {/* src id */}
            <Form.Item name={'src_id'} label="Shuttlerock ID"
               
            >
                <Input />
            </Form.Item>

             {/* Src role */}
             <Form.Item
                name="access_role"
                label="Access role"
                rules={[
                {
                    required: true,
                    message: 'Please select Access role!',
                },
                ]}
            >
                <Select placeholder="Select access role">
                    <Option value="designer">Designer</Option>
                    <Option value="editor">Editor</Option>
                    <Option value="admin">Admin</Option>
                </Select>
            </Form.Item>

            {/* summit button */}
            <div className='flex justify-start items-center'>
                <Form.Item >
                    <Button type="primary" htmlType="submit" className='rounded text-white bg-primaryBg outline-0 border-0 py-2 px-4 hover:bg-primaryBg hover:bg-opacity-80'>
                        Submit
                    </Button>
                </Form.Item>
            <button className='button ml-2 mb-[24px]' onClick={handleCancle}> Cancle</button>
            </div>
           
        </Form>
    </div>
  );
}
