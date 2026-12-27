import { Link } from "react-router"
export function RednerDashboardFastLinks({ drl }) {
    //drl
    return (
        <div className="dashboard-fast-links-wrapper flex w-full flex-1 flex-col p-[10px]">
            <div className="dashboard-fast-links-title-wrapper min-h-[30px] flex shrink-0 items-center">
                <div className="flex items-center">
                    FAST LINKS:
                </div>
            </div>
            <div className="dashboard-fast-links-grid-wrapper grid flex-1 grid-cols-2 content-start gap-x-[10px] gap-y-[5px] rounded-[10px] p-[5px]">
                {drl.map(link => (
                    <Link key={link.path} className="dashboard-fast-link-wrapper flex min-h-[30px] items-center rounded-[5px] px-[5px] wrap-anywhere" to={`/${link.path}`}>
                        {link.name}
                    </Link>
                ))}
            </div>
        </div>)
}

