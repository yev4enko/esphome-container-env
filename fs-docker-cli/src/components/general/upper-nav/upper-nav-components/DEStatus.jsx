
export function RenderUpperDEStatus(props) {

    return (
        <>
            <div className="ml-auto upper-nav-de-status-wrapper flex h-full flex-row items-center">
                <div className="upper-nav-de-status-indicator-wrapper h-full flex flex-row items-center">
                    <div className="flex flex-row h-full items-center gap-[10px]">DE-Status: {props.dEStatus ? <div title="DE:Running" className=" border-solid h-[20px] w-[20px] bg-green-700 "></div> : <div title="DE:Stopped" className=" border-[2px] border-solid h-[20px] w-[20px] bg-red-700 "></div>}</div>
                </div>
            </div>
        </>
    )
}