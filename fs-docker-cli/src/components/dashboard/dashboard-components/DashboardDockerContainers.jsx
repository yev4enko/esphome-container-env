import { useState } from "react";
import DashboardDockerSection from "./DashboardDockerSection.jsx";

export default function RenderDockerStaticContainer({ containers, cro }) {
    const [containersOpen, setContainersOpen] = useState(false);

    function containersOpenToggle() {
        setContainersOpen(prev => !prev);
    }

    const exited = containers.filter(container => container.State === "exited").length;
    

    return (
        <DashboardDockerSection
            title="CONTAINERS"
            open={containersOpen}
            onToggle={containersOpenToggle}
            summary={
                <div className="flex flex-wrap gap-x-[10px]">
                    <span>Running: {containers.length - exited}</span>
                    <span>Exited: {exited}</span>
                </div>
            }
            rows={containers}
            columns={cro}
            rowKey={container => container.ID}
            emptyMessage="No Docker containers found."
        />
    );
}
