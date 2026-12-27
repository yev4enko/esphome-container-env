import { RenderImageModalContent } from "../ImageModalContent.jsx"
import { useImageForm } from "../useImageForm.js"
import { loadArgs } from "../../../../shared/imageCommands.js"

const InputForm = {
    archive: null,
    quiet: false,
}

const LoadImageConfig = [
    {
        title: "Archive Configuration",

        fields: [
            { name: "archive", title: "Image Archive", element: "input", type: "file" }
        ]
    },
    {
        title: "Load Options",

        fields: [
            { name: "quiet", title: "Quiet Mode", element: "input", type: "checkbox", defaultChecked: InputForm.quiet }
        ]
    }
];

export function RenderLoadImageModal({ refresh }) {
    const form = useImageForm(InputForm, loadArgs)
    return (
        <RenderImageModalContent className="env-images-image-modal-load-wrapper"
            config={LoadImageConfig} form={form} action="Load" refresh={refresh}
            submit={data => window.dockerAPI.dockerLoad(data)} />
    )
}
