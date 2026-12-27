import { RenderImageModalContent } from "../ImageModalContent.jsx"
import { useImageForm } from "../useImageForm.js"
import { pullArgs } from "../../../../shared/imageCommands.js"

const InputForm = {
    registry: "",
    image: "",
    tag: "latest",
    platform: "DEFAULT",
    allTags: false,
    quiet: false,
}

function pullImageConfig({ allTags }) {
    return [
        {
            title: "Image Configuration",

            fields: [
                { name: "registry", title: "Registry", element: "input", type: "text", defaultValue: InputForm.registry },
                { name: "image", title: "Image Name", element: "input", type: "text", defaultValue: InputForm.image },
                {
                    name: "tag", title: "Tag", element: "input", type: "text",
                    defaultValue: InputForm.tag, disabled: allTags
                },
                {
                    name: "platform",
                    title: "Platform",
                    element: "select",
                    defaultValue: InputForm.platform,
                    options: ["DEFAULT", "linux/amd64", "linux/arm64", "linux/arm/v7", "linux/386"]
                }
            ]
        },
        {
            title: "Pull Options",

            fields: [
                { name: "allTags", title: "All Tags", element: "input", type: "checkbox", defaultChecked: InputForm.allTags },
                { name: "quiet", title: "Quiet Mode", element: "input", type: "checkbox", defaultChecked: InputForm.quiet }
            ]
        }
    ]
}

export function RenderPullImageModal({ refresh }) {
    const form = useImageForm(InputForm, pullArgs)
    return (
        <RenderImageModalContent className="env-images-image-modal-pull-wrapper"
            config={pullImageConfig(form.object)} form={form} action="Pull" refresh={refresh}
            submit={data => window.dockerAPI.dockerPull(data)} />
    )
}
