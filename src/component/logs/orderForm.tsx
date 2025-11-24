import  React, {useState, useEffect} from 'react';
import {useAppDispatch,  useAppSelector} from "../../store/hook"
import { getRegions, } from '../../store/orders/action';
import { handleAddOrder, setShowOrderForm} from '../../store/logs/action';
import { Button, Form, Input, InputNumber,Select, } from 'antd';
export interface IAppProps {
   
}
const { Option } = Select;
const validateMessages = {
    required: '${label} is required!',
    types: {
      email: '${label} is not a valid email!',
      number: '${label} is not a valid number!',
    },
    number: {
      range: '${label} must be between ${min} and ${max}',
    },
  }
  
export default function OrderForm (props: IAppProps) {
    
    const dispatch = useAppDispatch();
    const [form] = Form.useForm();
    const regions = useAppSelector(state=> state.orders.regions)
    const isOrderForm = useAppSelector(state=> state.logs.isOrderForm)
    const OrderType = [
        {
            lable: '3D',
            value: '3D'
        },
        {
            lable: 'LIVE',
            value: 'live'
        },
        {
            lable: 'Instant Experience',
            value: 'Instant Experience'
        },
        {
            lable: 'Playables',
            value: 'Playables'
        },
        {
            lable: 'Poll ads',
            value: 'Poll ads'
        },
        {
            lable: 'Others',
            value: ''
        }
    ]

    ///get regions
    useEffect(()=>{
        dispatch(getRegions())
    }, []) 
    const onFinish = (values: any) => {
        dispatch(handleAddOrder([values.name, values.region, values.deliverables, values.extraDeliverables, values.orderType]));
        form.setFieldsValue({name: "", region: "", deliverables: "", extraDeliverables: "", orderType: ""});
        
    };

    const handleCancle = (e:any)=>{
        e.preventDefault();
        form.setFieldsValue({name: "", region: "", deliverables: "", extraDeliverables: "", orderType: ""});
        dispatch(setShowOrderForm(false))
    }
    
    return(
        isOrderForm && 
        <div className='flex w-full p-3 justify-center items-center bg-white rounded border mb-5'>
             <Form  form={form} name="orderForm" onFinish={onFinish}
             className="w-full pt-[24px] px-[24px] form" 
                initialValues={{orderType: ""}}
             validateMessages={validateMessages} layout={'vertical'} scrollToFirstError>
            {/* name */}
            <Form.Item name='name' label="Order Name" 
                rules={[
                {
                    required: true,
                    message: `Please input Order's name`,
                },
                ]}
            >
                <Input />
            </Form.Item>


            {/* region */}
            <Form.Item
                name="region"
                label="Region"
                rules={[
                {
                    required: true,
                    message: 'Please select region!',
                },
                ]}
            >
                <Select placeholder="Select region">
                    {regions && regions.map((value:any, key:number)=>
                        <Option value={value.name} key={key}>{value.name}</Option>
                    )}
                   
                </Select>
            </Form.Item>
            
            {/*deliverables */}
            <Form.Item name={'deliverables'} label="Deliverables"
                rules={[
                    {
                        required: true,
                        message: `Please input the number of deliverables`,
                    },
                    {
                        min: 1,
                        type: 'number',
                        message: `The deliverbales minimum is 1`,
                    },
                ]}
            >
                <InputNumber  className="w-full" placeholder='0'/>
            </Form.Item>

             {/*Extra deliverables */}
             <Form.Item name={'extraDeliverables'} label="Extra Deliverables"
              
            >
                < InputNumber min={0} className="w-full"  placeholder='0'/>
            </Form.Item>

             {/* orderType */}
             <Form.Item
                name="orderType"
                label="Order Type"
              
            >
                <Select placeholder="Select Order Type">
                    {OrderType && OrderType.map((value:any, key:number)=>
                        <Option value={value.value} key={key}>{value.lable}</Option>
                        
                    )}
                   
                </Select>
            </Form.Item>

            
            {/* summit button */}
            <div className='flex justify-start items-center '>
                <Form.Item >
                    <Button type="primary" htmlType="submit" className='rounded text-white bg-primaryBg outline-0 border-0 px-4 hover:bg-primaryBg hover:bg-opacity-80'>
                        Submit
                    </Button>
                </Form.Item>
            <button className='button ml-2 mb-[24px]' onClick={handleCancle}> Cancle</button>
            </div>
           
        </Form>
        </div>
    )
  
}
