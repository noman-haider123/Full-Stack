import { Navigate } from "react-router-dom";

const Guest = ({children}) =>{
    let token = localStorage.getItem("token");
    return !token ? children : <Navigate to={'/dashboard'}/>
}
export default Guest;