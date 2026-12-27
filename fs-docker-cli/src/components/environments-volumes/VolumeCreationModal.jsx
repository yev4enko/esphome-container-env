import { validateVolume, volumePairs } from "../../shared/volumeCommands.js"
import { RenderGeneralVolumeModal } from "./modal-volumes-components/VolumeModalGeneral.jsx"
import { RenderDriverOptionsVolumeModal } from "./modal-volumes-components/VolumeModalDriverOptions.jsx"
import { RenderLabelsVolumeModal } from "./modal-volumes-components/VolumeModalLabels.jsx"
import { RenderVolumeModalSummary } from "./modal-volumes-components/VolumeModalSummary.jsx"
import { RenderCreationModal } from "../general/modal/CreationModal.jsx"

const sections = [
    { name: "General", component: RenderGeneralVolumeModal },
    { name: "Driver Options", component: RenderDriverOptionsVolumeModal },
    { name: "Labels", component: RenderLabelsVolumeModal },
    { name: "Create Volume", component: RenderVolumeModalSummary, className: "mt-auto self-end font-semibold" }
]

export function RenderVolumeCreationModal(props) {
    return (
        <RenderCreationModal {...props} sections={sections} resource="Volume"
            className="env-volumes-volume-creation-modal-wrapper" validate={validateVolume}
            submit={form => window.dockerAPI.dockerVolumeCreate({
                ...form,
                options: volumePairs(form.options),
                labels: volumePairs(form.labels)
            })} />
    )
}
