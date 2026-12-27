import { RenderCreationModal } from "../../general/modal/CreationModal.jsx"
import { RenderContainerModalSummary } from "./modal-containers-components/ContainerModalSummary.jsx"
import { RenderGeneralContainerModal } from "./modal-containers-components/ContainerModalGeneral.jsx"
import { RenderExecutionContainerModal } from "./modal-containers-components/ContainerModalExecution.jsx"
import { RenderPortsContainerModal } from "./modal-containers-components/ContainerModalPorts.jsx"
import { RenderVolumesContainerModal } from "./modal-containers-components/ContainerModalVolumes.jsx"
import { RenderEnvironmentContainerModal } from "./modal-containers-components/ContainerModalEnvironment.jsx"
import { RenderNetworkContainerModal } from "./modal-containers-components/ContainerModalNetwork.jsx"
import { RenderResourcesContainerModal } from "./modal-containers-components/ContainerModalResources.jsx"
import { RenderRestartPolicyContainerModal } from "./modal-containers-components/ContainerModalRestartPolicy.jsx"
import { RenderHealthCheckContainerModal } from "./modal-containers-components/ContainerModalHealthCheck.jsx"
import { RenderLoggingContainerModal } from "./modal-containers-components/ContainerModalLogging.jsx"
import { RenderSecurityContainerModal } from "./modal-containers-components/ContainerModalSecurity.jsx"

const sections = [
    { name: "General", component: RenderGeneralContainerModal },
    { name: "Execution", component: RenderExecutionContainerModal },
    { name: "Ports", component: RenderPortsContainerModal },
    { name: "Volumes", component: RenderVolumesContainerModal },
    { name: "Environment", component: RenderEnvironmentContainerModal },
    { name: "Network", component: RenderNetworkContainerModal },
    { name: "Resources", component: RenderResourcesContainerModal },
    { name: "Restart Policy", component: RenderRestartPolicyContainerModal },
    { name: "Health Check", component: RenderHealthCheckContainerModal },
    { name: "Logging", component: RenderLoggingContainerModal },
    { name: "Security", component: RenderSecurityContainerModal },
    { name: "Create Container", component: RenderContainerModalSummary, className: "mt-auto self-end font-semibold" }
]

export function RenderContainerCreationModal(props) {
    return (
        <RenderCreationModal {...props} sections={sections} resource="Container"
            className="env-containers-container-creation-modal-wrapper"
            submit={form => window.dockerAPI.dockerContainerCreate(form)} />
    )
}
