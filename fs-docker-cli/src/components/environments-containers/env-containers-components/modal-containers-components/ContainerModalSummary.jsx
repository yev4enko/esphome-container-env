import { RenderModalSummary } from "../../../general/modal/ModalSummary.jsx"
import { imageReference } from "../../../../shared/imageCommands.js"
import { containerCreateArgs, containerRows } from "../../../../shared/containerCommands.js"

function fieldRows(field, input) {
    // The full reference may already contain the registry and tag.
    if (field.name === "registry" || field.name === "tag") return []
    if (field.name === "image") return [{ key: "Image", value: imageReference(input) }]
    const raw = input[field.name]
    const value = typeof raw === "string" ? raw.trim() : raw
    if (Array.isArray(value)) {
        const rows = field.name === "arguments" ? value : containerRows(value)
        return rows.map((row, index) => ({
            key: `${field.title} ${index + 1}`,
            value: field.fields.filter(item => row[item.name])
                .map(item => item.type === "checkbox" ? item.title : `${item.title}: ${row[item.name]}`)
                .join(" · ")
        }))
    }
    if (!value || (field.element === "select" && value === "DEFAULT")) return []
    return [{ key: field.title, value: value === true ? "Yes" : value }]
}

export function RenderContainerModalSummary({ form, sections, pending, onCreate }) {
    const groups = sections.filter(({ component }) => component.config).map(({ name, component }) => ({
        title: name,
        rows: component.config.flatMap(group => group.fields.flatMap(field => fieldRows(field, form.object)))
    })).filter(group => group.rows.length)

    return (
        <RenderModalSummary resource="Container" groups={groups} args={containerCreateArgs(form.object)}
            form={form} pending={pending} onCreate={onCreate} />
    )
}
