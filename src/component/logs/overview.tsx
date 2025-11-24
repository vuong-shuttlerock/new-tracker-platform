import * as React from 'react';

export interface IAppProps {
  data: any,
  date: number
}

export default function OverView (props: IAppProps) {
  const {data, date} = props
  return (
    <div className='flex w-full p-4 md:p-9 justify-between items-center bg-white rounded border'>
        <div className="missing ">
            <p className='text-primaryBg text-center font-bold text-3xl'> {(date - data.length).toString().padStart(2, "0")}</p>
            <p>Completed</p>
        </div>
        <div className="completed ">
             <p className='text-center font-bold text-rose-400 text-3xl '>{(data.length).toString().padStart(2, "0")}</p>
             <p>Missing</p>
        </div>
    </div>
  );
}
