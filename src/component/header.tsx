import { memo , useState, useEffect, useLayoutEffect} from "react"
import {showOverlay} from '../store/utils/action'
import {useDispatch} from 'react-redux';
import jwt_decode from "jwt-decode";
import {
    useNavigate,
    useLocation
  } from "react-router-dom";
const Header = (props:any)=>{
    const dispatch  = useDispatch()
    let navigate = useNavigate();
    let location = useLocation();
    const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('user')!))
    const handleLogout = ()=>{
        localStorage.removeItem("user");
        navigate("/signin", { replace: true })
    }

    useEffect(()=>{
        const decoded:any = userInfo ?  jwt_decode(userInfo?.accessToken) : null;
        ///check expire for 30 day;
        var day = 60*60*24;
        
        const gap = Math.round((new Date().getTime())/1000 - decoded?.iat)/day;
        if(!userInfo){
            navigate("/signin", { replace: true })
        }
        if(gap >= 30){
            navigate("/signin", { replace: true })
            localStorage.removeItem("user");
        }else{
           
            if(location.pathname !== '/log'){
                ( decoded?.accessRole !== "admin" && decoded?.accessRole !== "editor") &&  navigate("/log", { replace: true })
            }
        }
        dispatch(showOverlay(false))
    },[location])

    return (
        userInfo && 
            <div className="w-full top-0 fixed h-[64px] shadow mb:h-[100px] bg-white z-[100] rounded-b-md">
                <div className="flex items-center justify-between h-full">
                    <div className="logo ml-margin">
                        <img src="./logo_black.png" alt="" className = 'w-48 md:w-56 min-w-[120px] '/>
                    </div>
                    <div className="info mr-margin ">   
                        <div className="user flex items-center">
                            <img src="./assets/logout.svg" onClick={handleLogout} alt="" className="logout mr-0 md:mr-5 w-5 md:w-6"/>
                            <img src="./assets/notification.svg" alt="" className="mr-5 w-7 hidden md:block"/>
                            {userInfo?.photoURL?
                                <img src={userInfo.photoURL} alt="" className="rounded-[50%] w-12 h-12 hidden md:block"/>
                                : <div className="rounded-[50%] w-10 h-10 bg-slate-600 hidden md:block"></div>
                            }
                            <div className="user-info ml-5 hidden md:block">
                                <p className="text-left"><span> Hello </span> <span className="font-bold text-primaryBg"> {userInfo.displayName} </span></p>
                                <p className="text-left leading-4"> Have a nice day!</p>
                            </div>
                        </div>
                    </div>
                </div>
         </div>
        
       
    )
}
export default memo(Header)