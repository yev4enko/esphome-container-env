import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    name: "",
    registry: "",
    image: "",
    tag: "latest",
    platform: "DEFAULT",
    pullPolicy: "missing",
    labels: [],
}

const GeneralContainerConfig = [
    {
        title: "Container Configuration",

        fields: [
            { name: "name", title: "Container Name", element: "input", type: "text", defaultValue: InputForm.name },
            { name: "registry", title: "Registry", element: "input", type: "text", defaultValue: InputForm.registry },
            { name: "image", title: "Image Name", element: "input", type: "text", defaultValue: InputForm.image },
            { name: "tag", title: "Tag", element: "input", type: "text", defaultValue: InputForm.tag },
            {
                name: "platform",
                title: "Platform",
                element: "select",
                defaultValue: InputForm.platform,
                options: ["DEFAULT", "linux/amd64", "linux/arm64", "linux/arm/v7", "linux/386"]
            },
            {
                name: "pullPolicy",
                title: "Pull Policy",
                element: "select",
                defaultValue: InputForm.pullPolicy,
                options: ["missing", "always", "never"]
            }
        ]
    },
    {
        title: "Container Metadata",

        fields: [
            {
                name: "labels",
                title: "Labels",
                element: "dynamicList",
                defaultValue: InputForm.labels,

                fields: [
                    { name: "key", title: "Key", element: "input", type: "text", defaultValue: "" },
                    { name: "value", title: "Value", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    }
];

export function RenderGeneralContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-general-wrapper" config={GeneralContainerConfig} />
    )
}

RenderGeneralContainerModal.initialForm = InputForm
RenderGeneralContainerModal.config = GeneralContainerConfig
