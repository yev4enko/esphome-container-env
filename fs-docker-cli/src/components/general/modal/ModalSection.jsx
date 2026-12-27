import { useRef, useState } from "react"

function inputValue(input) {
    if (input.type === "checkbox") return input.checked
    if (input.type !== "file") return input.value
    const file = input.files[0]
    if (!file) return null
    const path = window.dockerAPI.filePath(file)
    if (!file.webkitRelativePath) return path
    // Keep the selected root folder, even when the first file is nested.
    const suffix = file.webkitRelativePath.slice(file.webkitRelativePath.indexOf("/"))
    return path.slice(0, -suffix.length)
}

function RenderModalField({ field, name, form }) {
    const checkbox = field.type === "checkbox"

    return (
        <label title={field.title} className={`modal-section-field-wrapper flex min-w-0 wrap-anywhere border-[1px] p-[5px] ${checkbox ? "flex-row items-center gap-[5px]" : "flex-col"}`}>
            {field.name}:
            {field.element === "select" ? (
                <select name={name} onChange={(e) => {
                    form?.setForm(name, e.target.value)
                }} defaultValue={field.defaultValue} className="min-w-0 w-full">
                    {field.options.map(option => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            ) : (
                <input name={name} type={field.type} step={field.step} webkitdirectory={field.webkitdirectory} defaultValue={field.defaultValue}
                    value={field.value} disabled={field.disabled} placeholder={field.placeholder}
                    defaultChecked={field.defaultChecked} onChange={(e) => {
                        form?.setForm(name, inputValue(e.target))
                    }} className={checkbox ? "shrink-0" : "min-w-0 w-full h-[30px] border-[1px] p-[3px]"} />
            )}
            {field.hint && <small>{field.hint}</small>}
        </label>
    )
}

function RenderModalList({ field, form }) {
    const [rows, setRows] = useState([])
    const nextId = useRef(0)

    const values = form?.object[field.name] ?? []

    function addRow() {
        const id = nextId.current++
        setRows(prev => [...prev, id])
        const row = Object.fromEntries(field.fields.map(item => [item.name, item.type === "checkbox" ? Boolean(item.defaultChecked) : item.defaultValue ?? ""]))
        form?.setForm(field.name, [...values, row])
    }

    return (
        <div className="modal-section-list-wrapper col-span-full flex flex-col gap-[10px] border-[1px] p-[5px]">
            <div className="flex flex-wrap items-center justify-between gap-[5px]">
                <div title={field.title}>{field.name}:</div>
                <button className="border-[1px] rounded-[10px] p-[5px]" onClick={addRow} aria-label={`Add ${field.title}`}>+ ADD</button>
            </div>
            {rows.map((id, index) => (
                <div key={id} className="grid grid-cols-1 @min-[400px]:grid-cols-2 gap-[10px] border-[1px] p-[5px]">
                    {field.fields.map(item => (
                        <RenderModalField key={item.name} field={item} name={`${field.name}[${index}].${item.name}`}
                            form={{ setForm: (_, value) => form?.setForm(field.name,
                                values.map((row, i) => i === index ? { ...row, [item.name]: value } : row)) }} />
                    ))}
                    <button className="col-span-full justify-self-end border-[1px] rounded-[10px] p-[5px]"
                        aria-label={`Remove ${field.title} ${index + 1}`}
                        onClick={() => {
                            setRows(prev => prev.filter(row => row !== id))
                            form?.setForm(field.name, values.filter((_, i) => i !== index))
                        }}>
                        REMOVE
                    </button>
                </div>
            ))}
        </div>
    )
}


export function RenderModalSection({ section, form }) {
    return (
        <div className="modal-section-wrapper flex flex-col">
            <div className="modal-section-title-wrapper flex items-center min-h-[40px] border-[1px]">
                {section.title}
            </div>
            <div className="grid grid-cols-1 @min-[400px]:grid-cols-2 gap-[10px]">
                {section.fields.map(field => field.element === "dynamicList"
                    ? <RenderModalList key={field.name} field={field} form={form} />
                    : <RenderModalField key={field.name} field={field} name={field.name} form={form} />
                )}
            </div>
        </div>
    )
}
