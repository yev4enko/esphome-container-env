import { useState } from "react";
import DashboardDockerSection from "./DashboardDockerSection.jsx";

export default function RenderDockerStaticVolume({ volumes, vro }) {
    const [volumesOpen, setVolumesOpen] = useState(false);

    function volumesOpenToggle() {
        setVolumesOpen(prev => !prev);
    }

    return (
        <DashboardDockerSection
            title="VOLUMES"
            open={volumesOpen}
            onToggle={volumesOpenToggle}
            summary={<div>Total volumes: {volumes.length}</div>}
            rows={volumes}
            columns={vro}
            rowKey={volume => volume.Name}
            emptyMessage="No Docker volumes found."
        />
    );
}
