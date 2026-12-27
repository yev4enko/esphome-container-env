import { useState } from "react"
import { Link, Outlet } from "react-router";
import { useLocation } from "react-router";
import { RenderLeftNavAction } from "./left-nav-components/LeftNavAction.jsx"
import { RenderLeftNavContent } from "./left-nav-components/LeftNavContent.jsx";

export default function RenderLeftNav(props) {
    return (
        <>
            <div className="left-navbar-wrapper  w-fit  flex flex-row">
                <RenderLeftNavAction refresher={props.refresher} docker={props.docker} leftNavActions={props.leftNavActions} lastTab={props.lastTab} />
                <RenderLeftNavContent leftNavActions={props.leftNavActions} tabs={props.tabs} lastTab={props.lastTab} />
            </div>
        </>
    )
}