import React from "react"
import {Outlet } from "react-router-dom";
export interface Nav{

}
const Navbar = (props: Nav)=>{
    return (
        <Outlet/>
    )
}
export default Navbar