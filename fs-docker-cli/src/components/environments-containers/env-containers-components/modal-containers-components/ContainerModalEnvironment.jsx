import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    environment: [],
    envFiles: [],
}

const EnvironmentContainerConfig = [
    {
        title: "Environment Variables",

        fields: [
            {
                name: "environment",
                title: "Environment Variables",
                element: "dynamicList",
                defaultValue: InputForm.environment,

                fields: [
                    { name: "key", title: "Variable Name", element: "input", type: "text", defaultValue: "" },
                    { name: "value", title: "Value", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    },
    {
        title: "Environment Files",

        fields: [
            {
                name: "envFiles",
                title: "Environment Files",
                element: "dynamicList",
                defaultValue: InputForm.envFiles,

                fields: [
                    { name: "file", title: "Environment File", element: "input", type: "file" }
                ]
            }
        ]
    }
];

export function RenderEnvironmentContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-environment-wrapper" config={EnvironmentContainerConfig} />
    )
}

RenderEnvironmentContainerModal.initialForm = InputForm
RenderEnvironmentContainerModal.config = EnvironmentContainerConfig
