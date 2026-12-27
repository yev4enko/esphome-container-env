import { useState } from "react"

export function useConfirmModal() {
    const [confirmOpen, setConfirmOpen] = useState(false)

    return {
        modalState: confirmOpen,
        openModal: () => setConfirmOpen(true),
        closeModal: () => setConfirmOpen(false),
        toggleState: () => setConfirmOpen(prev => !prev),
        toggleModal: modalEl => confirmOpen ? modalEl.current.showModal() : modalEl.current.close()
    }
}
