import { Link } from "react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faChartColumn,
    faTerminal,
    faMicrochip,
    faTruckFast,
    faUser
} from '@fortawesome/free-solid-svg-icons';


export function RenderUpperUser() {

    return (
        <>
            <div className="upper-nav-user-wrapper flex flex-row pl-[40px] pr-[8px] items-center h-full">
                <div className="hover:bg-gray-300 hover:w-[80px] upper-nav-user-profile-link-wrapper flex flex-row  items-center justify-center h-[32px] w-[32px]  overflow-hidden ">
                    <Link className="flex flex-row h-full items-center ml-[48px] gap-[10px]" to={"/user"}><FontAwesomeIcon icon={faUser}></FontAwesomeIcon>User</Link>
                </div>
            </div>
        </>
    )
}