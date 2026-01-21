import { Navigate } from "react-router";

const Protected = ({children}) =>{
    let token = localStorage.getItem("token");
    return token ? children : <Navigate to={'/login'}/>
}
export default Protected;