import { RenderModalSummary } from "../../general/modal/ModalSummary.jsx"
import { volumeCreateArgs, volumePairs } from "../../../shared/volumeCommands.js"

export function RenderVolumeModalSummary({ form, pending, onCreate }) {
    const { name, driver, options, labels } = form.object
    const groups = [
        { title: "General", rows: [
            { key: "Name", value: name.trim() },
            { key: "Driver", value: driver.trim() }
        ] },
        { title: "Driver Options", rows: volumePairs(options) },
        { title: "Labels", rows: volumePairs(labels) }
    ]
    return (
        <RenderModalSummary resource="Volume" groups={groups} args={volumeCreateArgs(form.object)}
            form={form} pending={pending} onCreate={onCreate} />
    )
}
