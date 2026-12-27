import { useState } from "react";
import DashboardDockerSection from "./DashboardDockerSection.jsx";

export default function RenderDockerStaticImages({ images, iro }) {
    const [imagesOpen, setImagesOpen] = useState(false);

    function imagesOpenToggle() {
        setImagesOpen(prev => !prev);
    }

    const dependent = images.filter(image => image.Containers).length;

    return (
        <DashboardDockerSection
            title="IMAGES"
            open={imagesOpen}
            onToggle={imagesOpenToggle}
            summary={<div>Total dependent containers: {dependent}</div>}
            rows={images}
            columns={iro}
            rowKey={image => `${image.ID}:${image.Repository}:${image.Tag}`}
            emptyMessage="No Docker images found."
        />
    );
}
