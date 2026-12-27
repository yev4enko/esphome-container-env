import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faXmark } from "@fortawesome/free-solid-svg-icons"


export function RenderRightNavActionsNavigation({ targetObj, renderName, rightNavObjOptions }) {
    return (
        <div className="flex flex-row h-[50px] items-center justify-between  p-[5px]">
            <div onClick={() => { rightNavObjOptions.clear() }} className="right-nav-close-button-wrapper h-[40px] w-[40px] flex flex-row items-center justify-center border-[1px] rounded-[10px]">
                <button className="flex flex-row items-center justify-center"
                ><FontAwesomeIcon icon={faXmark}></FontAwesomeIcon>
                </button>
            </div>
            <div className="flex flex-row gap-[5px]">
                <div>ACTIONS:</div>
                <div>{renderName === "volumes" && targetObj.Name}</div>
                <div>{renderName === "images" && targetObj.Repository}</div>
                <div>{renderName === "containers" && targetObj.Names}</div>
            </div>
        </div >)
}