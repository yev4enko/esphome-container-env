import { Outlet, useLocation } from "react-router"
import RenderLeftNav from "./general/left-nav/LeftNavbar.jsx"
import RenderUpperNav from "./general/upper-nav/UpperNavbar.jsx"
import { RenderRecentTabs } from "./general/rtabs/RecentTabs.jsx"
import { useState } from "react"

export default function RenderMainPage(props) {

    const [openedTabs, setOpenedTabs] = useState([])
    const [openedLeftNav, setOpenedLeftNav] = useState([])
    const [lastUsedTab, setLastUsedTab] = useState([])

    const tabs = {
        list: openedTabs,
        add: (tabObjInput) => {
            setOpenedTabs((prev) => prev.some((tabObjArrayed) => tabObjArrayed.name === tabObjInput.name)
                ? prev
                : [...prev, tabObjInput]
            );
        },
        remove: (tab) => { setOpenedTabs((prev) => prev.filter((tabObj) => tabObj.name !== tab.name)) }
    }

    const lastTab = {
        list: lastUsedTab,
        set: (lastUsedTabObj) => setLastUsedTab(lastUsedTabObj),
        clear: () => setLastUsedTab([])
    }

    const leftNavActions = {
        info: openedLeftNav,
        status: openedLeftNav.length > 0,
        clear: () => { setOpenedLeftNav([]) },
        toggle: (section) => {
            setOpenedLeftNav((prev) =>
                prev.some((sectObj) => sectObj.name === section.name)
                    ? []
                    : [section]
            )
        }
    }

    return (
        <>
            <div className="main-page-wrapper flex flex-row h-[calc(100vh)] overflow-hidden">
                <RenderLeftNav refresher={props.refresher} docker={props.docker} leftNavActions={leftNavActions} tabs={tabs} lastTab={lastTab} />
                <div className="flex flex-col w-full">
                    <RenderRecentTabs tabs={tabs} lastTab={lastTab} />
                    <main className="main-page-content-wrapper flex flex-row px-[5px] pb-[10px] w-full flex-1 min-h-0">
                        <Outlet />
                    </main>
                </div>
            </div >
        </>)
}