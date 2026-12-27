import { Link } from "react-router"

export function RenderUpperLogo() {
    return (
        <div title="About" className="upper-nav-logo-wrapper flex flex-row h-full bg-amber-300 pl-[5px] pr-[8px] items-center justify-center w-[50px] h-[50px]">
            <div className="upper-nav-logo-mark-wrapper flex flex-row items-center justify-center h-full w-full">
                <Link to={"/about"}>{`<D`}</Link>
            </div>
        </div>
    )
}