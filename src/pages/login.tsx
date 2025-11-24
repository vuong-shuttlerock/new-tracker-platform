import React, {useState} from 'react';
import lottie from "lottie-web";
import * as astro from './autro.json'

import {signin} from "../component/authentication/firebase_config"
import { verifySignIn } from '../store/auth/action';
import { useNavigate} from "react-router-dom";
import {checkAccessRole} from "../store/deigners/action"
import {useAppDispatch} from "../store/hook"
const generateStars = ()=>{
    const stars = 600;
    const starElements = []
   for(var i =0 ; i<stars; i++){
        starElements.push( <div className='star' key={i}></div>)
   }
   return starElements
}
const Login = () => {
    const dispatch = useAppDispatch();
    const [isShuttlerockEmail, setShuttlerockEmail] = useState(true)
    const element = React.useRef<HTMLDivElement>(null);
    let navigate = useNavigate();

    //load lottie animation
    React.useEffect(() => {
        if(element.current) // add this
        lottie.loadAnimation({
            animationData: astro,
            container: element.current,
            loop: true
        });
    }, []); 

    ///handle signin
    const handleSignin = async ()=>{
        try{
            const result = await signin();
            const user:any = result.user;
          
            // check valid shuttlerock email
            const pattern =  /^.+(shuttlerock.com)$/
            const isValidEmail =  pattern.test(user.email);
            if(isValidEmail){
                setShuttlerockEmail(true);
                //verify email and return accessToken if meet conditions
                const userInfo =  await dispatch(verifySignIn(user.email));
                console.log(userInfo)

                //store it on local storage
                const store = {
                    displayName: user.displayName,
                    email: user.email,
                    photoURL: user.photoURL,
                    role: userInfo ? userInfo.accessRole : null,
                    accessToken : userInfo ? userInfo.accessToken : null,
                }
                localStorage.setItem('user', JSON.stringify(store));

                if(store.role === "admin" || store.role === "editor"){
                    navigate("/", { replace: true })
                }else if(store.role === "designer"){
                    navigate("/log", { replace: true })
                }else{
                    navigate("/not-found")
                }                
                
            }else{
                setShuttlerockEmail(false)
            }

        }catch(err){
            console.log(err)
        }
       
      
        
    }
  return (
 
        <div className="relative w-screen h-screen bg-gradient-to-r from-[#1D0E3D] to-[#06001D] cursor-pointer">
            <div className="stars w-full h-full absolute top-0 left-0 overflow-hidden">
                {generateStars()}
            </div>
        
            <div className="w-full h-full absolute top-0 left-0 overflow-hidden">
                {/* stone */}
                <img src="assets/stone.svg" alt="" className='stone absolute min-w-[80px] w-[9%] top-[8%] left-[7%] mix-blend-screen'/>
                <img src="assets/stone02.svg" alt="" className='stone absolute min-w-[80px] w-[8%] mix-blend-screen right-[5%] top-[10%]'/>
                <img src="assets/stone03.svg" alt=""  className='stone absolute min-w-[60px] w-[8%] top-[80%] left-[30%] mix-blend-screen'/>
                {/* plane */}
                <img src="assets/plane.svg" alt="" className='planet absolute w-[30%] xl:w-[20%] min-w-[100px] mix-blend-screen top-[20px] md:top-[-15%] right-[10%] '/>
                <img src="assets/plane02.svg" alt="" className='planet absolute  w-[18%] min-w-[120px] right-[-5.5%] bottom-[-7%] '/>
                <img src="assets/plane03.svg" alt="" className='planet absolute w-[13%] min-w-[80px] top-[60%]'/>
                {/* logo */}
                <img src="assets/white logo.svg" alt=""  className='absolute min-w-[160px] w-[18%] top-[90%] left-1/2 translate-x-[-50%]'/>
            </div>
            {isShuttlerockEmail &&
                <div className="astro-wrapper overflow-hidden w-full h-full absolute top-0 left-0 flex justify-center">
                    <div ref={element} className="w-[40%] min-w-[300px] top-[-24%] relative "/>
                </div>
            }
           
           
            <img src="assets/login_button.svg" alt=""
            onClick={handleSignin}
            className='relative m-auto min-w-[140px] w-[16%] top-[65%] cursor-pointer hover:scale-110 file:transition-all duration-200' />
            {!isShuttlerockEmail &&
                <div className='relative z-[99] p-4 mb:p-12 rounded border-red-400 border bg-red-500  bg-opacity-40 m-auto top-1/2 -translate-y-[100%] max-w-[80%] left-0 mb:max-w-fit'>
                    <p className='text-red-500 text-xl font-goldman'>
                        You're not belong this planet,
                        <br/> please use Shuttlerock account
                    </p>
                </div>
            }
        </div>

  )
};

export default Login;
