export function RenderUpperSearch() {
    return (
        <>
            <div className="upper-nav-search-wrapper flex flex-row w-fit h-full items-center">
                <div className="flex flex-row upper-nav-search-field-wrapper border-solid border-[1px] w-[300px] h-3/5">
                    <input className="w-full h-full flex flex-row" placeholder="Search..."></input>
                </div>
                <div className="upper-nav-search-submit-wrapper border-solid border-[1px] w-[60px] h-3/5 flex flex-row items-center  justify-center">
                    <button>SEND</button>
                </div>
            </div>

        </>
    )
}