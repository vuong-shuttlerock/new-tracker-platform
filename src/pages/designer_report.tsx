import * as React from 'react';
import FormReport from '../component/logs/form';
import HistoryLogAnt from '../component/logs/historyLogAnt';
import OverView from '../component/logs/overview';
import Missing from '../component/logs/missing';
import Navbar from '../component/logs/navbar'
export interface IAppProps {
}

const DesignerLog =(props: IAppProps) =>{

  return (
    <>
        <div className='xl:flex xl:relative z-[50] '>
            {/* main area */}
            <div className='w-full xl:w-[calc(100%_-_320px_-_30px)] 3xl:w-[calc(100%_-_400px_-_30px)] designers-report-container'>
                {/* form report */}
                <FormReport/>
                {/* history report */}
                <div className='history-ant-table mt-[50px]'>
                  <h1 className='font-bold text-2xl text-start mb-5 text-textColor'> History Logs</h1>
                    <HistoryLogAnt/>
                  </div>
                </div>
            {/* navbar area */}
            <Navbar/>
          
        </div>
    </>
   
  );
}
export default DesignerLog