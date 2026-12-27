import { useEffect, useState, useRef } from "react"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faCircleXmark,
    faSquareXmark,
    faChevronLeft
} from '@fortawesome/free-solid-svg-icons';

import { RednerActionsErorElement } from "./ActionsErrorEl.jsx";

export function RenderContainerActions(props) {

    const [actionsInnerSection, setActionsInnerSection] = useState([])
    const [statsData, setStatsData] = useState([])
    const [openError, setOpenError] = useState(false)
    const [errorText, setErrorText] = useState("")

    const inputValue = useRef(null)

    const ais = {
        array: actionsInnerSection,
        toggle: (actionObj, containerName) => { setActionsInnerSection((prev) => actionObj === undefined ? [] : [{ ...actionObj, contName: containerName }]) }
    }

    const inputEl = {
        value: () => { return inputValue.current.value },
        clear: () => { inputValue.current.value = "" },
        isEmpty: () => { return inputValue.current.value.length > 0 }
    }

    const err = {
        close: () => { setOpenError(false) }
    }

    useEffect(() => {
        async function setStateDataAsync() {
            if (ais.array[0] !== undefined) {
                if (ais.array[0].name === "stats") {
                    const res = await ais.array[0].fn(ais.array[0].contName)

                    setStatsData(res)
                }
            }
        }
        setStateDataAsync()


    }, [actionsInnerSection])


    async function renameContainer(callback) {
        try {
            if (inputEl.isEmpty()) {
                await callback
                await props.refresher.container()
            }

        }
        catch (error) {
            setOpenError(true)
            setErrorText(String(error))
            setTimeout(() => {
                setOpenError(false)
            }, 10000)
        }
    }


    async function action(callback) {
        try {
            await callback
            await props.refresher.container();
        } catch (error) {
            setOpenError(true)
            setErrorText(String(error))
            setTimeout(() => {
                setOpenError(false)
            }, 10000)
        }

    }

    return (
        <>
            {props.containerAction.arr.length > 0 && (
                <div className="env-containers-actions-wrapper flex flex-col fixed h-full right-0 w-[350px] pt-[10px] pb-[10px] pl-[5px] pr-[5px]">
                    <div className="env-containers-actions-header-wrapper flex flex-row h-[60px] items-center  p-[10px] w-full gap-[10px] mb-[22px]">
                        <div className="env-containers-actions-icon-button-wrapper flex flex-row h-[40px] w-[40px]  items-center justify-center">
                            <button className="flex items-center justify-center" onClick={(e) => { props.containerAction.toggle() }} ><FontAwesomeIcon icon={faSquareXmark}></FontAwesomeIcon></button>
                        </div>
                        <div className="flex flex-col">
                            <div>CONTAINER ACTIONS</div>
                            <div>{props.containerAction.arr[0].Names}</div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full h-full">
                        <div className="env-containers-actions-column-wrapper flex flex-col w-full h-full  gap-[5px] p-[5px]">
                            {actionsInnerSection.length === 0 && props.container.map(([sectionName, actionArr], index) => {
                                return (
                                    <div key={index} className="env-containers-actions-group-wrapper flex flex-col w-10/10  justify-between gap-[5px] mb-[5px]">
                                        <div className="env-containers-actions-group-title-wrapper flex flex-row w-full">
                                            <div>{sectionName}:</div>
                                        </div>

                                        {actionArr.map((actionObj, index) => {
                                            return (
                                                <div className="flex flex-row justify-between w-full h-[30px]">
                                                    <div className="env-containers-actions-button-wrapper border-[1px] flex flex-row items-center w-8/10 pl-[5px]">
                                                        < button onClick={async (e) => {
                                                            actionObj.actionsub && ais.toggle(actionObj, props.containerAction.arr[0].Names)
                                                            !actionObj.actionsub && (
                                                                await action(actionObj.fn(props.containerAction.arr[0].Names))
                                                            )


                                                        }} title={actionObj.title}>{actionObj.name.toUpperCase()}
                                                        </button>
                                                    </div>
                                                    <div className="flex flex-row items-center justify-center w-[30px] h-full border-[1px]">
                                                        <div title={actionObj.title.single}>?</div>
                                                    </div>
                                                </div>)
                                        })}

                                    </div>
                                )
                            })}
                            {actionsInnerSection.length > 0 && (

                                <div className="env-containers-actions-details-wrapper flex flex-col w-full">
                                    <div className="env-containers-actions-details-header-wrapper flex flex-row  gap-[10px] p-[5px]">
                                        <div className="env-containers-actions-icon-button-wrapper flex flex-row h-[40px] w-[40px]  items-center justify-center">
                                            <button className="flex items-center justify-center" onClick={(e) => { ais.toggle() }} ><FontAwesomeIcon icon={faChevronLeft}></FontAwesomeIcon></button>
                                        </div>
                                        <div className="flex flex-col">
                                            <div>CONTAINER SUB-ACTION</div>
                                            <div className="flex flex-row gap-[4px]">
                                                <div>ACTION: </div>
                                                <div>{
                                                    ais.array.map((actionObj) => {
                                                        return (
                                                            <div>{actionObj.name}</div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-[10px] p-[5px] w-full h-full">
                                        {
                                            ais.array[0].name === "stats" && (
                                                Object.entries(statsData).map(([key, value]) => {
                                                    return (
                                                        <div className="env-containers-actions-stats-row-wrapper flex flex-row h-[40px] items-center border-[1px] p-[7px] ">
                                                            <div className="env-containers-actions-stats-label-wrapper flex flex-row w-1/3">
                                                                <div>{key}:</div>
                                                            </div>
                                                            <div className="env-containers-actions-stats-value-wrapper flex flex-row">
                                                                <div>{value}</div>
                                                            </div>
                                                        </div>
                                                    )
                                                })
                                            )}
                                        {
                                            ais.array[0].name === "rename" && (
                                                <div className="flex flex-col w-full gap-[20px]">
                                                    <div className="env-containers-actions-rename-current-name-wrapper flex flex-col w-full h-full gap-[10px] border-[1px] p-[7px]">
                                                        <div className="env-containers-actions-rename-label-wrapper w-full h-[40px] justify-center flex flex-col border-[1px] p-[7px]">
                                                            <div >Container Old Name:</div>
                                                        </div>
                                                        <div className="env-containers-actions-rename-value-wrapper w-full h-[40px] justify-center flex flex-col border-[1px] p-[7px]">
                                                            <div >{ais.array[0].contName}</div>
                                                        </div>
                                                    </div>
                                                    <div className="env-containers-actions-rename-new-name-wrapper flex flex-col gap-[10px] border-[1px] p-[7px]">
                                                        <div className="env-containers-actions-rename-label-wrapper w-full h-[40px] justify-center flex flex-col border-[1px] p-[7px]">
                                                            <div>Container New Name:</div>
                                                        </div>
                                                        <div className="env-containers-actions-rename-input-wrapper w-full h-[40px] justify-center flex flex-col border-[1px] p-[7px]">
                                                            <input ref={inputValue} type="text"></input>
                                                        </div>
                                                    </div>

                                                    <div className="env-containers-actions-rename-actions-wrapper flex flex-row justify-between">
                                                        <div className="env-containers-actions-rename-button-wrapper flex flex-row items-center justify-center border-[1px] p-[7px]">
                                                            <button>Cancel</button>
                                                        </div>
                                                        <div className="env-containers-actions-rename-button-wrapper flex flex-row items-center justify-center border-[1px] p-[7px]">
                                                            <button onClick={async () => {
                                                                await renameContainer(ais.array[0].fn(ais.array[0].contName, inputEl.value()))
                                                            }} >Apply</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )

                                        }
                                    </div>
                                </div>
                            )}
                        </div>
                    </div >
                </div>
            )}
            {openError && (
                <RednerActionsErorElement errortext={errorText} err={err}></RednerActionsErorElement>
            )}
        </>

    )
}