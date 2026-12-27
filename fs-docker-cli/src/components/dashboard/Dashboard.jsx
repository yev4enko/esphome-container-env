import RenderDashboardDocker from "./dashboard-components/DashboardDockerData.jsx";
import RenderDashboardSystemInfo from "./dashboard-components/DashboardSystemInfo.jsx";

import { RednerDashboardFastLinks } from "./dashboard-components/DashboardFastLinks.jsx"


const containerRenderObj = [
    { name: "NAME", type: "text", width: "w-2/6", dataKey: "Names" },
    { name: "STATE", type: "text", width: "w-1/6", dataKey: "State" },
    { name: "IMAGE", type: "text", width: "w-1/6", dataKey: "Image" },
    { name: "PORTS", type: "text", width: "w-1/6", dataKey: "Port" },
    { name: "RUNNING", type: "text", width: "w-1/6", dataKey: "RunningFor" },
]

const imageRenderObj = [
    { name: "NAME", type: "text", width: "w-2/8", dataKey: "Repository" },
    { name: "CONTAINERS", type: "text", width: "w-1/12", dataKey: "Containers" },
    { name: "SIZE", type: "text", width: "w-1/6", dataKey: "Size" },
    { name: "TAG", type: "text", width: "w-1/6", dataKey: "Tag" },
    { name: "CREATED AT", type: "text", width: "w-2/6", dataKey: "CreatedAt" },
]

const volumeRenderObj = [
    { name: "NAME", type: "text", width: "w-2/6", dataKey: "Name" },
    { name: "MOUNTING POINT", type: "text", width: "w-4/6", dataKey: "Mountpoint" },
]

const dashboardRenderLinks = [
    { name: "COMPOSE", path: "compose" },
    { name: "CONTAINERS", path: "containers" },
    { name: "IMAGES", path: "images" },
    { name: "VOLUMES", path: "volumes" },
    { name: "TERMINALS", path: "terminals" },
]



export function RenderDashboard(props) {
    return (
        <div className="dashboard-wrapper flex h-full w-full justify-between pt-[10px]">
            <div className="flex flex-col min-w-0 w-29/60 gap-[10px]">
                <RenderDashboardDocker dockerDashboard={props.dockerDashboard} cro={containerRenderObj} iro={imageRenderObj} vro={volumeRenderObj} />
                <RednerDashboardFastLinks drl={dashboardRenderLinks}></RednerDashboardFastLinks>
            </div>
            <RenderDashboardSystemInfo pc={props.dockerData.pc} />
        </div>
    );
}
