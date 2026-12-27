import { useEffect } from "react"
import { Link } from "react-router"




export function RenderRecentTabs(props) {

    return (<>
        {
            props.tabs.list.length > 0 && (
                <div className="recent-tabs-wrapper w-full flex flex-row h-[35px] overflow-hidden pl-[10px] pr-[10px]">
                    <div className="shrink-0 recent-tabs-list-wrapper flex flex-row w-full h-full items-end ">
                        {props.tabs.list.map((tabObj, index) => {
                            return (
                                <div className="flex flex-row h-full recent-tabs-tab-wrapper2">
                                    <Link key={tabObj.link} to={tabObj.link} className={`${props.lastTab.list.name === tabObj.name ? "h-[32px]  recent-tabs-tab-active-wrapper" : ""} recent-tabs-tab-wrapper shrink-0 min-w-[200px] w-1/6  h-[32px] flex items-center justify-center  `} onClick={(e) => { props.lastTab.set(tabObj) }} >
                                        {tabObj.name}
                                    </Link>
                                    <div className={`${props.lastTab.list.name === tabObj.name ? "h-29/30 recent-tabs-tab-active-wrapper-button" : ""} recent-tabs-tab-wrapper-button shrink-0  h-[32px]  w-[30px]  flex items-center justify-center  `} >
                                        <button onClick={() => {
                                            props.tabs.remove(tabObj)
                                        }}>x</button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )
        }
    </>)
}