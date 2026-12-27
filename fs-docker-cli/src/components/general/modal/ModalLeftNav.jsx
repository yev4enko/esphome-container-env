import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAngleDown, faAngleRight } from "@fortawesome/free-solid-svg-icons"

export function RenderModalLeftNav({ sections, name, setName }) {
    return (
        <nav className="modal-left-nav-wrapper flex h-full w-3/10 shrink-0 flex-col gap-[10px] overflow-y-auto p-[10px]">
            {sections.map(({ name: section, className = "" }) => (
                <button key={section} onClick={() => setName(section)} aria-pressed={name === section}
                    className={`${className} modal-left-nav-button-wrapper flex min-h-[40px] shrink-0 items-center gap-[5px] rounded-[10px] px-[5px] text-left uppercase wrap-anywhere`}>
                    {section}
                    <FontAwesomeIcon className="ml-auto" icon={name === section ? faAngleDown : faAngleRight} />
                </button>
            ))}
        </nav>
    )
}
