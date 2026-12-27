import { RenderImageModalContent } from "../ImageModalContent.jsx"
import { useImageForm } from "../useImageForm.js"
import { buildArgs } from "../../../../shared/imageCommands.js"

const InputForm = {
    image: "",
    tag: "latest",
    dockerfile: null,
    context: null,
    target: "",
    builder: "DEFAULT",
    network: "DEFAULT",
    platform: "DEFAULT",
    buildArgs: [],
    labels: [],
    additionalTags: [],
    noCache: false,
    pull: false,
    quiet: false,
    load: true,
}



const BuildImageConfig = [
    {
        title: "Build Configuration",
        fields: [
            { name: "image", title: "Image Name", element: "input", type: "text", defaultValue: InputForm.image },
            { name: "tag", title: "Tag", element: "input", type: "text", defaultValue: InputForm.tag },
            { name: "dockerfile", title: "Dockerfile", element: "input", type: "file" },
            { name: "context", title: "Build Context", element: "input", type: "file", webkitdirectory: "" },
            { name: "target", title: "Build Target", element: "input", type: "text", defaultValue: InputForm.target },
            {
                name: "builder",
                title: "Builder",
                element: "select",
                defaultValue: InputForm.builder,
                options: ["DEFAULT"]
            },
            {
                name: "network",
                title: "Network",
                element: "select",
                defaultValue: InputForm.network,
                options: ["DEFAULT", "none", "host"]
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
        title: "Build Parameters",

        fields: [
            {
                name: "buildArgs",
                title: "Build Arguments",
                element: "dynamicList",
                defaultValue: InputForm.buildArgs,

                fields: [
                    { name: "key", title: "Key", element: "input", type: "text", defaultValue: "" },
                    { name: "value", title: "Value", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "labels",
                title: "Labels",
                element: "dynamicList",
                defaultValue: InputForm.labels,

                fields: [
                    { name: "key", title: "Key", element: "input", type: "text", defaultValue: "" },
                    { name: "value", title: "Value", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "additionalTags",
                title: "Additional Tags",
                element: "dynamicList",
                defaultValue: InputForm.additionalTags,

                fields: [
                    { name: "image", title: "Image Name", element: "input", type: "text", defaultValue: "" },
                    { name: "tag", title: "Tag", element: "input", type: "text", defaultValue: "latest" }
                ]
            }
        ]
    },
    {
        title: "Build Options",

        fields: [
            { name: "noCache", title: "No Cache", element: "input", type: "checkbox", defaultChecked: InputForm.noCache },
            { name: "pull", title: "Pull Base Image", element: "input", type: "checkbox", defaultChecked: InputForm.pull },
            { name: "quiet", title: "Quiet Mode", element: "input", type: "checkbox", defaultChecked: InputForm.quiet },
            { name: "load", title: "Load Into Docker", element: "input", type: "checkbox", defaultChecked: InputForm.load }
        ]
    }
];


export function RenderBuildImageModal({ refresh }) {
    const form = useImageForm(InputForm, buildArgs)
    return (
        <RenderImageModalContent className="env-images-image-modal-build-wrapper"
            config={BuildImageConfig} form={form} action="Build" refresh={refresh}
            submit={data => window.dockerAPI.dockerBuild(data)} />
    )
}
