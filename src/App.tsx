import React, {useEffect, useRef, useState} from 'react';
import './App.scss';
import 'antd/dist/antd.css';
import {Login, DesignerLog, Navbar, DashBoard, Designers, NotFound, DesignersLogs} from './pages/'
import Layout from './component/layout';
import { Nav, Header } from './component';
import lottie from "lottie-web";
import * as astroFly from './pages/atro-fly.json'
import {
  Routes,
  Route,
  Navigate,
  useNavigate
} from "react-router-dom";
function App() {
    const [isSignIn, setSignIn] = useState(false);
    const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('user')!))
    const element = useRef<HTMLDivElement>(null);

    let navigate = useNavigate();

    ////check signin
    useEffect(() => {
        const user: any = JSON.parse(localStorage.getItem('user')!);
        if(userInfo){
            setSignIn(true);
            setUserInfo(user);
           // navigate("/", { replace: true })
        }else{
            //navigate("/signin", { replace: true })
        }
    }, []);
     ///austro lottifi
     useEffect(() => {
        if(element.current && isSignIn) // add this
           lottie.loadAnimation({
             animationData:  astroFly,
             container: element.current,
             loop: true
           });
      }, []);

  return (
    <div className="App">
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<DashBoard />} />
                <Route path="log" element={<DesignerLog />} />
                <Route path="designers" element={<Designers/>} />
                <Route path="logs" element={<DesignersLogs/>} />
            </Route>
            <Route path="/signin" element={<Login/>} />
           
            <Route path="*" element={<NotFound />} />
        </Routes>
      
       
      
    </div>
  );
}

export default App;
