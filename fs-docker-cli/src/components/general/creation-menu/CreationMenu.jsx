import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faRotateRight,
    faGear,
    faPlus
} from '@fortawesome/free-solid-svg-icons';



export function RenderCreationMenu({ name, modal, refresher }) {
    return (
        <div className="env-creation-nemu-wrapper flex flex-row gap-[10px] mt-[10px] mb-[50px]">
            <div onClick={() => {
                modal()
            }} className="ml-auto env-containers-container-create-menu-create-wrapper flex flex-row w-1/10 rounded-[10px] h-full items-center justify-center">
                <button >{name.toUpperCase()}<FontAwesomeIcon icon={faPlus} /></button>
            </div>
            <div className="env-containers-container-create-menu-settings-wrapper w-[30px] h-[30px] flex flex-row items-center justify-center rounded-[50px]">
                <FontAwesomeIcon icon={faGear}></FontAwesomeIcon>
            </div>
            <button onClick={refresher} title="Reload Containers" className="env-containers-container-create-menu-refresh-wrapper w-[30px] h-[30px] flex flex-row items-center justify-center rounded-[50px]">
                <FontAwesomeIcon icon={faRotateRight}></FontAwesomeIcon>
            </button>
        </div>
    )
}