import { useEffect, useState } from "react"
import { Link } from "react-router"
import { RenderUpperLogo } from "./upper-nav-components/Logo.jsx"
import { RenderUpperSearch } from "./upper-nav-components/Search.jsx"
import { RenderUpperUser } from "./upper-nav-components/User.jsx"
import { RenderUpperDEStatus } from "./upper-nav-components/DEStatus.jsx"

export default function RenderUpperNav(props) {

    return (
        <>
            <div className="upper-navbar-wrapper flex flex-row h-[50px] w-full border-b-black border-b-solid border-b-[1px] overflow-hidden">
                <RenderUpperLogo />
                <RenderUpperSearch />
            </div>
        </>
    )
}