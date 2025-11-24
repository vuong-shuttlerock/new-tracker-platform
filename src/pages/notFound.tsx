import * as React from 'react';
import lottie from "lottie-web";
import * as astro404 from './404.json'
export interface IAppProps {
}

export default function NotFound (props: IAppProps) {
  const element = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if(element.current) // add this
    lottie.loadAnimation({
        animationData: astro404,
        container: element.current,
        loop: true
    });
}, []); 
  return (
    <div className='flex justify-center items-center w-full bg-gradient-to-r h-screen from-[#1D0E3D] to-[#06001D] ' >
       
        <div className="404 fixed -left-[25%] xl:-left-[20%] 3xl:-left-[1%]" ref={element} ></div>
       
    </div>
  );
}
