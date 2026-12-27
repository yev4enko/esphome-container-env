import { useState } from "react"
import { RenderConfirmModal } from "../../general/modal/ConfirmModal.jsx"
import { useConfirmModal } from "../../general/modal/useConfirmModal.js"
import { RenderModalSection } from "../../general/modal/ModalSection.jsx"
import { RednerActionsErorElement } from "../../environments-containers/env-containers-components/ActionsErrorEl.jsx"

export function RenderImageModalContent({ className, config, form, submit, action, refresh }) {
    const [error, setError] = useState("")
    const [pending, setPending] = useState(false)
    const [completed, setCompleted] = useState(null)

    const confirmOperation = useConfirmModal()

    async function handleConfirm() {
        if (pending || !confirmOperation.modalState) return
        setPending(true)
        setError("")
        setCompleted(null)
        try {
            await submit(form.object)
            setCompleted(form.object)
            await refresh()
        } catch (err) {
            setError(err.message || String(err))
        } finally {
            confirmOperation.closeModal()
            setPending(false)
        }
    }

    return (
        <>
            <div className={`env-images-image-modal-content-wrapper ${className} @container flex flex-1 flex-col gap-[5px] min-h-0 w-full overflow-y-auto wrap-anywhere`}>
                {config.map(section => (
                    <RenderModalSection key={section.title} section={section} form={form} />
                ))}
            </div>
            <footer className="flex max-h-[40%] shrink-0 flex-col gap-2 rounded-lg border border-[#5d5d6a] p-3">
                <span>Command preview</span>
                <code className="overflow-y-auto whitespace-pre-wrap wrap-anywhere">{form.command}</code>
                <button type="button" aria-haspopup="dialog" disabled={pending} onClick={confirmOperation.openModal}
                    className="shrink-0 rounded p-2 uppercase disabled:opacity-50">
                    {action}
                </button>
                {completed === form.object && <span role="status">{action} completed</span>}
            </footer>
            <RenderConfirmModal modalOperation={confirmOperation} resource="Image" action={action}
                command={form.command} pending={pending} onConfirm={handleConfirm} />
            {error && <RednerActionsErorElement errortext={error} err={{ close: () => setError("") }} />}
        </>
    )
}
