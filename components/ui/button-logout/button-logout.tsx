import { logout } from "@/services/authService"


export default function ButtonLogout(){
    return(
        <button onClick={logout}>
            Logout
        </button>
    )
}