import React, {useEffect, useState} from 'react';
import { useAppSelector, useAppDispatch} from "../store/hook"
export interface IAppProps {
    type: string,
    alert: any
}

export default function Alert (props: IAppProps) {
    const {type, alert} = props
    let dispatch = useAppDispatch()

    const [isShowAlert, setShowAlert] = useState(false)
    useEffect(()=>{

        alert.code && setShowAlert(true);
        setTimeout(()=>{ 
            setShowAlert(false);
            
        }, 3000)
    }, [alert]);
    useEffect(()=>{
        dispatch({type, payload: {code: null}})
    }, [])
  return (
    <>
        {(isShowAlert && alert.code) &&
            <div className={"flex justify-center"}>
                <div className={alert.code === 200 ? "success" : alert.code === 404? "error" : "warning"}>
                    <p> {alert.messenger}</p>
                </div>
            </div>
        }
    </>
        

  );
}
