
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faRotateRight,
} from '@fortawesome/free-solid-svg-icons';



export function RenderImagesHeader(props) {
    return (
        <div className="env-images-images-header-wrapper w-full overflow-hidden flex flex-row h-[35px] border-[1px]">
            {props.iro.map((headerObj, index) => {
                return (
                    <div key={index} className={`env-images-images-header-column-wrapper ${headerObj.width} flex flex-row items-center ${headerObj.type === "text" ? "justify-start pl-[10px]" : "justify-center  "}  h-full`}>
                        {headerObj.type === "checkbox" && (
                            <input type={headerObj.type}></input>
                        )}
                        {headerObj.type === "text" && (
                            <div>{headerObj.name}</div>
                        )}
                        {headerObj.type === "icon" && (
                            <FontAwesomeIcon icon={headerObj.icon}>
                            </FontAwesomeIcon>
                        )}
                    </div>
                )
            })}
        </div>
    )
}