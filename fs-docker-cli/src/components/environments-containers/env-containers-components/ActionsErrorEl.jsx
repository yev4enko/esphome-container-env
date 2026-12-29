//перенести на новый компонент 
export function RednerActionsErorElement(props) {
    return (
        <div role="alert" className="env-containers-actions-error-el-wrapper z-50 max-w-full fixed top-0 right-0 flex flex-row border-red-700 border-[3px] border-solid bg-black p-[10px]">
            <div className=" env-containers-actions-error-el-message-wrapper max-h-[40vh] min-w-0 overflow-auto whitespace-pre-wrap wrap-anywhere w-[500px]">
                {props.errortext}
            </div>
            <div onClick={()=>{props.err.close()}} className="env-containers-actions-error-el-dismiss-wrapper w-[100px] h-[100px] flex flex-row items-center justify-center hover:bg-gray-400">
                <button>X</button>
            </div>
        </div>
    )
}