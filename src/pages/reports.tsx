import  React, {useEffect} from 'react';
import FormReport from '../component/logs_admin/form';
import HistoryLogAnt from '../component/logs_admin/historyLogAnt';
import { useAppSelector} from "../store/hook"
import OrderForm from '../component/logs_admin/orderForm'

export interface IAppProps {
}

const DesignersLogs =(props: IAppProps) =>{
    const isShowOrderForm = useAppSelector(state=>state.logsAdmin.isOrderForm);

  return (
    <>
        <div className='xl:flex  relative'>
            {/* main area */}
            <div className='w-full 2xl:w-[calc(100%_-_288px_-_30px-_20%)]  xl:ml-[calc(288px_+_30px)] xl:w-[calc(100%_-_288px_-_30px)]'>
                {/* form report */}
                <FormReport/>
                {/* history report */}
                <div className='history-ant-table mt-[50px]'>
                 
                    <HistoryLogAnt/>
                  </div>
                </div>
            {/* OrderForm area */}
             <div className={isShowOrderForm ? 
            '2xl:w-[calc(20%_-_30px)] 2xl:h-screen 2xl:relative 2xl:ml-[30px] 2xl:top-auto 2xl:left-auto 2xl:translate-x-0 z-[90] top-0 absolute w-[90%] max-w-[500px] -translate-x-1/2 left-1/2 xl:left-[calc(50%_-_288px_-_60px)] xl:translate-x-1/2':
            'hidden 2xl:w-[calc(20%_-_30px)] 2xl:h-screen  2xl:relative 2xl:ml-[30px] 2xl:top-auto 2xl:left-auto 2xl:translate-x-0 z-[90] 2xl:block'}>
                    {/* <Form isFull={true}/> */}
                <OrderForm/>
            </div>
        </div>
        {isShowOrderForm  &&
            <div className='overlay  bg-black bg-opacity-30 w-full h-full absolute top-0 left-0 2xl:hidden'>
            </div>
        }
          
    </>
   
  );
}
export default DesignersLogs