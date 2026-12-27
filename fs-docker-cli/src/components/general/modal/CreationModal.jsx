import { useEffect, useState } from "react"
import { useConfirmModal } from "./useConfirmModal.js"
import { RenderModalLeftNav } from "./ModalLeftNav.jsx"
import { RenderConfirmModal } from "./ConfirmModal.jsx"
import { RednerActionsErorElement } from "../../environments-containers/env-containers-components/ActionsErrorEl.jsx"

export function RenderCreationModal({ ref, modalOperation, onCreated, sections, resource, className, validate, submit }) {
    const [name, setName] = useState(sections[0].name)
    const [input, setInput] = useState(() => Object.assign({}, ...sections.map(({ component }) => component.initialForm)))
    const confirmOperation = useConfirmModal()
    const [pending, setPending] = useState(false)
    const [error, setError] = useState("")

    const form = {
        object: input,
        setForm: (key, value) => setInput(prev => ({ ...prev, [key]: value })),
        errors: validate?.(input) ?? []
    }

    useEffect(() => {
        if (ref.current.open !== modalOperation.modalState) {
            modalOperation.toggleModal(ref)
        }
    }, [ref, modalOperation])

    async function createResource() {
        if (pending || !confirmOperation.modalState || form.errors.length) return
        setPending(true)
        setError("")
        try {
            const result = await submit(form.object)
            confirmOperation.closeModal()
            modalOperation.closeModal()
            await onCreated(result)
        } catch (err) {
            confirmOperation.closeModal()
            setError(err.message || String(err))
        } finally {
            setPending(false)
        }
    }

    return (
        <>
            <dialog ref={ref} aria-label={`Create ${resource.toLowerCase()}`} onCancel={modalOperation.closeModal}
                className={`${className} fixed top-1/2 left-1/2 h-[80vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[10px] backdrop:bg-black/40 backdrop:backdrop-blur-sm`}>
                <div className="flex h-full ">
                    <RenderModalLeftNav sections={sections} name={name} setName={setName} />
                    <div className=" flex h-full min-w-0 flex-1 flex-col gap-[10px] whiutest-test p-[10px]">
                        <header className="flex shrink-0 flex-wrap items-center justify-between gap-[5px]">
                            <h2>CREATE {resource.toUpperCase()}</h2>
                            <button type="button" className="min-h-[30px] rounded-[5px] px-[10px]" onClick={modalOperation.closeModal}>
                                CLOSE MODAL
                            </button>
                        </header>
                        {sections.map(({ name: sectionName, component: Section }) => {
                            const active = name === sectionName
                            if (Section === sections.at(-1).component && !active) return null
                            return (
                                <div key={sectionName} hidden={!active} className="min-h-0 flex-1">
                                    <Section form={form} sections={sections} pending={pending} onCreate={confirmOperation.openModal} />
                                </div>
                            )
                        })}
                    </div>
                </div>
                {error && <RednerActionsErorElement errortext={error} err={{ close: () => setError("") }} />}
            </dialog>
            <RenderConfirmModal modalOperation={confirmOperation}
                resource={resource} name={input.name.trim()} pending={pending} onConfirm={createResource} />
        </>
    )
}
