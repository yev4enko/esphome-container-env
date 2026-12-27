import { useEffect, useRef } from "react"

export function RenderConfirmModal({ modalOperation, resource, name, pending, onConfirm, action = "Create", command }) {
    const ref = useRef(null)

    useEffect(() => {
        if (ref.current.open !== modalOperation.modalState) {
            modalOperation.toggleModal(ref)
        }
    }, [ref, modalOperation])

    return (
        <dialog ref={ref} aria-labelledby="creation-confirm-title" aria-describedby="creation-confirm-message"
            onCancel={event => {
                event.stopPropagation()
                if (pending) event.preventDefault()
                else modalOperation.closeModal()
            }}
            className="fixed top-1/2 left-1/2 w-[90vw] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-[10px] border border-[#5d5d6a] bg-[#28282a] p-5 text-neutral-100 backdrop:bg-black/50">
            <h2 id="creation-confirm-title" className="text-lg font-semibold">{action} {resource.toLowerCase()}?</h2>
            {command ? (
                <code id="creation-confirm-message" className="my-4 block max-h-[45vh] overflow-y-auto rounded bg-black/30 p-3 whitespace-pre-wrap wrap-anywhere">
                    {command}
                </code>
            ) : (
                <p id="creation-confirm-message" className="my-4 wrap-anywhere">
                    These settings will be final. Are you sure you want to create <strong>{name || `this ${resource.toLowerCase()}`}</strong> with the current configuration?
                </p>
            )}
            <div className="flex justify-end gap-3">
                <button type="button" disabled={pending} onClick={modalOperation.closeModal}
                    className="rounded border border-[#5d5d6a] px-4 py-1 hover:bg-neutral-700 disabled:opacity-50">No</button>
                <button type="button" disabled={pending} onClick={onConfirm}
                    className="rounded bg-blue-600 px-4 py-1 hover:bg-blue-500 disabled:opacity-50">
                    {pending ? "Working…" : "Yes"}
                </button>
            </div>
        </dialog>
    )
}
