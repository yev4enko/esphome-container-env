import RenderDockerStaticVolume from "./DashboardDockerVolume.jsx";
import RenderDockerStaticImages from "./DashboardDockerImages.jsx";
import RenderDockerStaticContainer from "./DashboardDockerContainers.jsx";

export default function RenderDashboardDocker(props) {
    const [containers, images, volumes] = props.dockerDashboard;

    return (
        <div className="dashboard-static-docker-wrapper flex min-h-0 w-full flex-col p-[10px]">
            <div className="dashboard-docker-title-wrapper min-h-[30px] flex items-center">
                <div className="flex items-center">
                    DASHBOARD CONTAINERS:
                </div>
            </div>
            <div className="flex min-h-0 flex-col gap-[5px]">
                <RenderDockerStaticContainer containers={containers.information} cro={props.cro} />
                <RenderDockerStaticImages images={images.information} iro={props.iro} />
                <RenderDockerStaticVolume volumes={volumes.information} vro={props.vro} />
            </div>

        </div>
    );
}
