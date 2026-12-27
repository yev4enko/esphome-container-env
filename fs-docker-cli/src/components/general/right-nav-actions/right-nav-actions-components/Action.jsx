import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faXmark, faAngleLeft } from "@fortawesome/free-solid-svg-icons"


export function RenderRightNavAction({ actionObj }) {
    return (
        <div className="right-nav-action-button-wrapper h-[40px] flex flex-row rounded-[10px] p-[10px] items-center justify-between">
            <FontAwesomeIcon icon={faAngleLeft}></FontAwesomeIcon>
            <button>{actionObj.name.toUpperCase()}</button>
        </div>
    )
}