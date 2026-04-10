import { Outlet } from "react-router-dom";
import { HomeNavBar } from "../components/navbar";

export default function Root () {
return (
    <> 
    <HomeNavBar/> 
    <Outlet/>
    </>
)
}