import { useState } from "react"
import { preview } from "../../../shared/imageCommands.js"

export function useImageForm(initial, args) {
    const [object, setObject] = useState(initial)

    function setForm(key, value) {
        setObject(previous => ({ ...previous, [key]: value }))
    }

    return { object, command: preview(args(object)), setForm }
}
