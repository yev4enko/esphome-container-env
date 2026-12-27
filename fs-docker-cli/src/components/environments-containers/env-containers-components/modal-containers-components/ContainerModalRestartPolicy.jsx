import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    restartPolicy: "no",
    maxRetries: "",
}

const RestartPolicyContainerConfig = [
    {
        title: "Restart Configuration",
        fields: [
            {
                name: "restartPolicy",
                title: "Restart Policy",
                element: "select",
                defaultValue: InputForm.restartPolicy,
                options: ["no", "always", "unless-stopped", "on-failure"]
            },
            { name: "maxRetries", title: "Maximum Retry Attempts", element: "input", type: "number", defaultValue: InputForm.maxRetries }
        ]
    }
];

export function RenderRestartPolicyContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-restart-policy-wrapper" config={RestartPolicyContainerConfig} />
    )
}

RenderRestartPolicyContainerModal.initialForm = InputForm
RenderRestartPolicyContainerModal.config = RestartPolicyContainerConfig
