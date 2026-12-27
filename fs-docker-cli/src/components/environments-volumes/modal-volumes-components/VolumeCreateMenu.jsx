import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPlus } from "@fortawesome/free-solid-svg-icons"

export function RenderVolumeCreationMenu() {
    return (
        <div className="env-volumes-volume-create-menu-wrapper mt-[5px] flex h-[40px] w-full justify-end p-[5px]">
            <button type="button" disabled aria-haspopup="dialog" aria-label="Create volume"
                className="flex items-center gap-[5px] border px-[10px] disabled:opacity-50">
                VOLUME <FontAwesomeIcon icon={faPlus} />
            </button>
        </div>
    )
}
