import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faChartSimple,
    faBoxesStacked,
    faTerminal,
    faPlay,
    faStop,
    faSpinner,
    faD,
} from '@fortawesome/free-solid-svg-icons';

import { Link } from "react-router"
import { useState } from "react"


const actions = [
    {
        name: "DASHBOARD",
        title: "Overview of system and Docker resources",
        type: "link",
        link: "/dashboard",
        action: null,
        buttons: [],
        icon: faChartSimple,
    },
    {
        name: "ENVIRONMENTS",
        title: "Manage containers, images, volumes and builds",
        type: "section",
        link: null,
        action: null,
        buttons: [
            {
                buttonName: "COMPOSE",
                link: "/compose"
            },
            {
                buttonName: "CONTAINERS",
                link: "/containers"
            },
            {
                buttonName: "IMAGES",
                link: "/images"
            },
            {
                buttonName: "VOLUMES",
                link: "/volumes"
            }
        ],
        icon: faBoxesStacked,
    },
    {
        name: "DOCKER",
        title: "Manage Docker Engine settings and configuration",
        type: "section",
        link: null,
        action: null,
        buttons: [],
        icon: faD,
    },
    {
        name: "TERMINALS",
        title: "Access and manage command line sessions",
        type: "section",
        link: null,
        action: null,
        buttons: [
            {
                buttonName: "D-TERMINAL",
                link: "/terminals/docker"
            },
            {
                buttonName: "L-TERMINAL",
                link: "/terminals/linux"
            }
        ],
        icon: faTerminal,
    },
    {
        name: "START",
        title: "",
        type: "button",
        link: null,
        action: null,
        buttons: [],
        icon: null,
    }
]

export function RenderLeftNavAction(props) {

    const [dockerButton, setDockerButton] = useState(false)
    const running = props.docker.status.fn

    async function toggleEngine() {
        setDockerButton(true)
        try {
            await props.docker.toggle.fn()
            await props.refresher.dockerEngine()
        } catch (error) {
            console.error(error)
        } finally {
            setDockerButton(false)
        }
    }

    return (
        <>
            <div className="left-nav-action-wrapper flex flex-col items-center h-full w-[50px]">
                <div className="left-nav-action-list-wrapper h-full w-full flex flex-col gap-[10px] pt-[5px] pb-[10px] items-center">
                    {actions.map((actionObj, index) => {
                        return (
                            <div key={index} className={`left-nav-action-item-wrapper rounded-[10px] h-[38px] w-[38px] flex flex-row items-center justify-center ${actionObj.type === "button" ? "mt-auto" : ""}`}>
                                {actionObj.type === "link"
                                    ? <Link title={actionObj.name} to={actionObj.link}><FontAwesomeIcon icon={actionObj.icon} onClick={(e) => {
                                        props.leftNavActions.clear()
                                        props.lastTab.clear()
                                    }}></FontAwesomeIcon></Link>
                                    : actionObj.type === "button"
                                        ? <button disabled={dockerButton}
                                            onClick={toggleEngine} title={`Docker Engine State: ${running ? "RUNNING" : "STOPPED"}`} className={running ? "text-red-600" : "text-green-600"}>{running
                                                ? <FontAwesomeIcon icon={faStop} ></FontAwesomeIcon>
                                                : <FontAwesomeIcon icon={faPlay}></FontAwesomeIcon>}
                                        </button>
                                        : <div className={`h-full w-full flex flex-row items-center justify-center`} title={actionObj.name} onClick={(e) => {
                                            props.leftNavActions.toggle(actionObj)
                                        }}><span className={` ${actionObj.name === props.leftNavActions.info[0]?.name ? "h-[30px] flex flex-row w-[2px] bg-white fixed left-0 " : null}`}></span><FontAwesomeIcon icon={actionObj.icon}></FontAwesomeIcon></div>
                                }
                            </div>)
                    })}
                </div>
            </div>
        </>
    )
}