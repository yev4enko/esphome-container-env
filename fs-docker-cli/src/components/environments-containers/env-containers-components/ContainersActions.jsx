import { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faChartSimple,
    faBoxesStacked,
    faTerminal,
    faPlay,
    faStop,
    faSpinner,
    faAngleDown,
    faAngleRight
} from '@fortawesome/free-solid-svg-icons';

export function RenderContainersActions(props) {

    const [openContainersList, setOpenContainersList] = useState(false)
    const toggle = () => { setOpenContainersList((prev) => !prev) }

    return (
        <div className={`env-containers-containers-actions-wrapper w-full  flex flex-row p-[10px] mt-[10px] mb-[20px] rounded-[10px]`}>
            <div className="flex flex-col items-center w-full overflow-hidden">
                <div className="flex flex-row w-full justify-between">
                    <div onClick={() => { toggle() }} className="env-containers-containers-actions-button-wrapper rounded-[10px] flex flex-row h-[40px] items-center gap-[5px] p-[10px]">
                        <FontAwesomeIcon icon={openContainersList ? faAngleDown : faAngleRight}></FontAwesomeIcon>
                        Containers:
                        <div>{props.checkbox.toggledArray.length}</div>
                    </div>
                    <div className="flex flex-row gap-[7px] items-center">
                        <div>Containers Actions:</div>
                        {props.container.map(([sectionName, actionArr], index) => {
                            return (
                                <div key={index} className="flex flex-row gap-[7px]">
                                    {actionArr.map((actionObj, index) => {
                                        return (
                                            <div className="flex flex-row w-full">
                                                {
                                                    actionObj.render.multiple && (
                                                        <div className="pt-[4px] border-[1px] p-[5px] rounded-[8px] flex flex-row items-center">
                                                            <button title={actionObj.title.multiple} >{actionObj.name}</button>
                                                        </div>
                                                    )
                                                }
                                            </div>)
                                    })}

                                </div>
                            )
                        })}
                    </div>
                </div>
                <div className={`flex flex-col w-full ${openContainersList ? "h-fit" : "h-[0px]"}`}>
                    Containers that will take place in actions:
                    {props.checkbox.toggledArray.length > 0
                        ?
                        <div className="flex flex-row w-full gap-[7px]">
                            {props.checkbox.toggledArray.map((contObj, index) => {
                                return (
                                    <div className="flex flex-row justify-center items-center pt-[4px] border-[1px] pb-[4px] pl-[6px] pr-[6px]" key={index}>{contObj.Names}</div>
                                )
                            })}
                        </div>
                        :
                        <div className="flex flex-row w-full gap-[7px]">
                            No containers selected. Please select containers using the checkboxes below to enable containers actions.
                        </div>
                    }

                </div>
            </div>
        </div>
    )
}