import { useState } from "react"
import { Link } from "react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faAngleDoubleRight,
    faAngleRight,
} from '@fortawesome/free-solid-svg-icons';

export function RenderLeftNavContent(props) {

    return (
        <div className="left-nav-content-wrapper">
            {props.leftNavActions.status && (
                <div className="left-nav-content-panel-wrapper w-[250px] text-white bg-gray-500 h-full pt-[5px] pb-[10px]">{
                    props.leftNavActions.info.map((actionObj, index) => {
                        return (
                            <div className="left-nav-content-section-wrapper w-full flex flex-col gap-[10px] items-center" key={index}>
                                <div className="left-nav-content-heading-wrapper p-[10px] w-18/20 h-[38px] flex-row underline"
                                    title={actionObj.title}
                                >
                                    <div>{actionObj.name}</div>
                                </div>
                                <div className="left-nav-content-links-wrapper flex flex-col w-18/20 gap-[10px]">
                                    {actionObj.buttons.map((buttonObj, index) => {
                                        return (
                                            <Link key={index} to={buttonObj.link} className="left-nav-content-link-wrapper rounded-2xl w-full flex flex-row h-[38px] items-center justify-between p-[10px]"
                                                onClick={(e) => {
                                                    props.tabs.add({ name: buttonObj.buttonName, link: buttonObj.link })
                                                    props.lastTab.set({ name: buttonObj.buttonName, link: buttonObj.link })
                                                }}
                                            >
                                                {buttonObj.buttonName}
                                                <FontAwesomeIcon icon={faAngleRight}></FontAwesomeIcon>
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })
                }</div>
            )
            }
        </div>
    )
}