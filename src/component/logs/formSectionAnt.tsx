import React, {useState, useCallback, useEffect} from 'react';
import {useAppDispatch, useAppSelector} from "../../store/hook"
import { setCurrent,  handleAddLogsAnt, handleUpdateLogsAnt, setAction, setShowOrderForm, handleGetOrderSheetList } from '../../store/logs/action';
import debounce from 'lodash.debounce'
import moment from 'moment';
import { getStatus } from '../../store/status/action';
import { Button, Form, Input, Select, Space, TimePicker, ConfigProvider, Spin} from 'antd';
import { MinusCircleOutlined, PlusOutlined,InfoCircleOutlined, LoadingOutlined } from '@ant-design/icons';

export interface IAppProps {
    
}
const { Option } = Select;

const antIcon = <LoadingOutlined style={{ fontSize: 24 }} spin />;
const customizeRenderEmpty = () => (
    <div style={{ textAlign: 'center' }}>
       <Spin />
    </div>
  );
export default function FormAnt (props: IAppProps) {

    const dispatch = useAppDispatch();
    const [region, setRegion] = useState<string[]>([])
    const [userQuery, setUserQuery] = useState("");
    
    ///get orderList form redux store
    const ordersList = useAppSelector(state=> state.logs.orders);
    const isLoading = useAppSelector(state=> state.logs.isLoading);
    const statusList = useAppSelector(state=> state.status.data)
    const current = useAppSelector(state => state.logs.current)
    const action = useAppSelector(state=> state.logs.action);
    const isOrderForm = useAppSelector(state=> state.logs.isOrderForm)
    const [form] :any = Form.useForm();
    const timeFormat = 'HH:mm';

    /// fill data on forms each update command require
    useEffect(()=>{
        const clone =  JSON.parse(JSON.stringify(current))?.data;

        const regions: string[] = []
        if(clone){
            const formData = clone.map((value:any, index:number) => {
                regions[index] = value.region;
                return  {
                    name: `["${value.name}","${value.region}"${value.deliverables? `,"${value.deliverables}"`: `,""`}${value.extraDeliverables? `,"${value.extraDeliverables}"`: `,""`}${value.order_type? `,"${value.order_type}"`: `,""`}]`.toLowerCase(),
                    status: value.status,
                    started: value.started ? moment(value.started) : "",
                    ended: value.ended? moment(value.ended) : "",
                    note: value.note,
            }})
            setRegion(regions)
            console.log(regions)
            form.setFieldsValue({logs: formData});
        }else{
            form.setFieldsValue({logs: [""]});
        }
    }, [current])
    //handle submit form
    const onFinish = (values:any) => {

        var logs = values.logs;
        var payload = {
            id : "",
            numberOfProjects : 0
            ,hours: 0
            ,data: []
        }
        if(logs){
          
            for(var log of logs){
                var projectName = JSON.parse(log.name);
                log.name = projectName[0];
                projectName[1] && (log.region = projectName[1])
                projectName[2] && (log.deliverables = projectName[2])
                projectName[3] && (log.extraDeliverables = projectName[3])
                projectName[4] && (log.order_type = projectName[4]);
                if(log.ended &&  log.started){
                    var ended  = new Date(log.ended.format('YYYY-MM-DD HH:mm:ss'));
                    var started =  new Date(log.started.format('YYYY-MM-DD HH:mm:ss'));
                    log.ended = ended;
                    log.started = started
                    log.hours = ((ended.getHours() + ended.getMinutes()/60) - (started.getHours() + started.getMinutes()/60)).toFixed(2);
                    payload.hours +=  parseInt(log.hours);
                }else{
                    log.ended = "";
                    log.started = ""
                }

                if(projectName[1] && projectName[1] !== 'leave' && projectName[1] !== 'training'){
                    payload.numberOfProjects+=1;
                }
               
             
            }
        }
        payload.data = logs;
        if(action.type.toLowerCase() === "submit"){
            dispatch(handleAddLogsAnt(payload))
        }else{
          payload.id = current.id
          dispatch(handleUpdateLogsAnt(payload));
          dispatch(setAction({type: "Submit"}))
        }

        dispatch(setCurrent({}))
        form.setFieldsValue({logs: [""]});
    };
    
    //handle on change form in order to disable status and note fields
    const handleFormChange = (changedValues:any, allValue: any)=>{
            ////check if change value is project name field
            var isExecute = false;
            var regions :string[]= JSON.parse(JSON.stringify(region));
            const tempHours:any = [];
            for (var value of changedValues.logs){
                value?.name && (isExecute = true)
            }
           
            ///if change project name field add region to regions state
            if (isExecute){
                const logs = allValue.logs
                for(var i in logs){
                    //{name: '["square_bxviii au lcl_014665_207","nam","7","",""]'}
                    const b = logs[i]?.name ? logs[i]?.name : null;
                    if(b){
                       
                        regions[parseInt(i)] = JSON.parse(b)[1]
                        console.log(JSON.parse(b)[1]);

                        ///check if internal value should be empty
                        (JSON.parse(b)[1] === "internal" || JSON.parse(b)[1] === "training" ||JSON.parse(b)[1] === "leave") && 
                        form.setFields([
                            {
                              name: ['logs', i, 'status'],
                              value: "",
                            },
                          ]);

                          ///check if not internal value should be empty
                        (JSON.parse(b)[1] !== "internal") &&
                            form.setFields([
                            {
                              name: ['logs', i, 'note'],
                              value: "",
                            },
                          ]);

                          ////check if not leave started and ended time should empty
                          if(JSON.parse(b)[1] === "leave"){
                                if(parseInt(i) > 0){
                                    tempHours[parseInt(i)] = form.getFieldValue(['logs', parseInt(i)-1,  'ended'])
                                }
                                
                                form.setFields([
                                        {
                                        name: ['logs', i, 'started'],
                                        value: "",
                                        },
                                ]);
                                form.setFields([
                                    {
                                        name: ['logs', i, 'ended'],
                                        value: "",
                                    },
                            ]);
                          }

                    }
                }
               
                setRegion(regions);
               
            }
    }
    ///////
  
    ///handle onSearch use debouce to update realtime orderList
    const handleOnSearch = (value:string)=>{
        setUserQuery(value);
       
    }

    const updateQuery = () => {
        dispatch(handleGetOrderSheetList());
        if(statusList.length < 1){
            dispatch(getStatus());
        }
    };

    const delayedQuery = useCallback(debounce(updateQuery, 300), [userQuery]);
    useEffect(() => {
        delayedQuery();
     
        // Cancel previous debounce calls during useEffect cleanup.
        return delayedQuery.cancel;
     }, [userQuery, delayedQuery]);

    
  return (
    
    <Form name="dynamic_form_nest_item" onFinish={onFinish} autoComplete="off" 
       className='ant-log-form'
      form={form}  onValuesChange ={handleFormChange}
      initialValues={{
        logs: [""],
      }}
    >
      <Form.List name="logs" >
        
        {(fields, { add, remove }) => (
        
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Space key={key}  align="baseline" className='block rounded-md md:flex mb-6 md:mb-0 p-5 md:p-0  bg-[#efefef] md:bg-transparent'>

                {/* project name */}
                <ConfigProvider renderEmpty={!isLoading ? undefined: customizeRenderEmpty }>
                    <Form.Item
                        label = { name=== 0 && "Project Name"}
                        name={[name, 'name']}   {...restField}
                            rules={[
                            {
                                required: true,
                                message: 'Please select the project name',
                            },
                            ]}
                        >
                            <Select placeholder="Select the project name" showSearch onSearch={handleOnSearch}>
                                {ordersList.map((value:any, key:number)=>
                                    <Option value={JSON.stringify(value).toLowerCase()} key={key}>{value[0]}</Option>
                                )}
                            
                            </Select>
                    </Form.Item>
                </ConfigProvider>
                {/* status */}
                <Form.Item
                  
                  noStyle
                  shouldUpdate={(prevValues, curValues) =>
                    
                    {return curValues.logs[name]?.name !== prevValues.logs[name]?.name || curValues.logs[name]?.status !== prevValues.logs[name]?.status ||
                        curValues.logs[name]?.started !== prevValues.logs[name]?.started || curValues.logs[name]?.ended !== prevValues.logs[name]?.ended}
                  }
                >
                     {() => (
                        <>
                            <Form.Item
                                
                                label = {name === 0 && "Status"}
                                name={[name, 'status']}  {...restField}
                                dependencies  = {[['logs', name, 'name']]}
                                rules={[
                                    { 
                                        required: region[name] !=='internal' && region[name] !=='leave' && region[name] !=='training',
                                        message: 'Please select the status',
                                    },
                                ]}
                                >
                                <Select
                                    disabled= {region[name] === "internal" || region[name] === "leave" || region[name] === "training"}
                                >
                                    {statusList.map((value:any, key:number)=>
                                    <Option value={value.name.toLowerCase()} key={key}>{value.name}</Option>
                                )}
                                </Select>
                            </Form.Item>

                            {/* start hours */}
                            <Form.Item  label = {name=== 0 && "Started"} name={[name, 'started']}  {...restField}
                            dependencies= {name >=0 ? [['logs', name -1, 'ended'], ['logs', name, 'name']] : [['logs', name, 'name']]}
                             rules={[
                                { 
                                    required: region[name] !=='leave',
                                    message: 'Please select the start time',
                                },
                                // ({ getFieldValue }) => ({
                                //     validator(_, value) {
                                //         ///incase region === leave
                                        
                                //         if(name === 0){
                                //             return Promise.resolve();
                                //         }
                                //         if(name > 0){
                       
                                //             console.log(getFieldValue(['logs', name -1,  'ended']))
                                //             console.log(getFieldValue(['logs', name,  'started']))
                                //             var  getPreviosEnd  = getFieldValue(['logs', name -1,  'ended']);
                                //             if(!value || !getFieldValue(['logs', name,  'started']) ){
                                //                 console.log("case 1")
                                //                 return Promise.resolve();
                                //             }
                                //             if(!getPreviosEnd || value.length <= 0 ){
                                //                 console.log("case 2")
                                //                 return Promise.resolve();
                                //             }
                                //             let l_end  = new Date(getFieldValue(['logs', name -1,  'ended']).format('YYYY-MM-DD HH:mm:ss'));
                                //             let started = new Date(value.format('YYYY-MM-DD HH:mm:ss'));
                                            
                                //             if(started < l_end){
                                //                 console.log("case 3")
                                //                 return Promise.reject(new Error('The started time must greater than end time of earlier project'));
                                //             }
                                            
                                //         }
                                        
                                //     },
                                // }),
                            ]}
                            >
                                <TimePicker format={timeFormat} disabled= {region[name] === "leave"} />
                            </Form.Item>

                            {/* ened hours */}
                            <Form.Item  label = {name=== 0 && "Ended"} name={[name, 'ended']}  {...restField}
                               
                                dependencies= {[['logs', name, 'started'], ['logs', name, 'name']]}
                                rules={[
                                    {
                                        required: region[name] !=='leave',
                                        message: 'Please select the end time',
                                    },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            ///incase region === leave
                                         
                                            if(region[name] === "leave"){
                                                return Promise.resolve();
                                            }
                                            if (!value || !getFieldValue(['logs', name,  'ended'])) {
                                                return Promise.resolve();
                                            }
                                            ///in case haven't enter started yet but enter ended
                                            if(!getFieldValue(['logs', name,  'started'])){
                                                return Promise.reject(new Error('The start time is missing'));
                                            }
                                            //compare ended hour to startd hours must be > 5 minute
                                            var started  = new Date(getFieldValue(['logs', name,  'started']).format('YYYY-MM-DD HH:mm:ss'));
                                            var ended = new Date(value.format('YYYY-MM-DD HH:mm:ss'));
                                            var gap =  (ended.getHours() + ended.getMinutes()/60) - (started.getHours() + started.getMinutes()/60)
                                            if (gap*60 > 5 ) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error('The end time must be bigger than start time atleast 5 minute'));
                                        },
                                    }),
                                ]}
                            >
                                <TimePicker  format={timeFormat} disabled= {region[name] === "leave"} />
                            </Form.Item>

                            {/* note */}

                            <Form.Item
                                noStyle
                                shouldUpdate={(prevValues, curValues) =>
                                    { return curValues.logs[name]?.name !== prevValues.logs[name]?.name || curValues.logs[name]?.status !== prevValues.logs[name]?.status}
                                }
                                >
                                    {() => (
                                        <Form.Item
                                        label = {name=== 0 && "Noted:"}
                                            name={[name, 'note']}  {...restField}
                                            >
                                        <Input placeholder="Note"  disabled= {region[name] !== "internal" }/>
                                        </Form.Item>
                                )}
                            </Form.Item>
                
                        </>
                       
                  )}
                </Form.Item>
                {key !== 0 &&
                    <MinusCircleOutlined
                    
                    onClick={() => {remove(name)}}
                    className="mb-3 lg:mb-0 relative z-[98]"/>
                }
                
              </Space>
            ))}
           
            <Form.Item>
              <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                Add field
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>
        <div className="hint flex justify-start items-center my-3 cursor-pointer group hover:bg-green relative z-[98]" onClick = {()=>{dispatch(setShowOrderForm(!isOrderForm))}}>
            <InfoCircleOutlined className='mr-2'/>
            <p className='group-hover:stroke-white'> Want to import the new order?</p>
        </div>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          {action.type}
        </Button>
      </Form.Item>
    </Form>

  );
}
