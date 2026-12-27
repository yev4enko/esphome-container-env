import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSquareXmark } from "@fortawesome/free-solid-svg-icons"

export function RenderImageActions(props) {

    const name = props.imageAction.name
    const dependentContainers = props.dockerData.container.information.filter(
        container => container.Image === name || container.Image.startsWith(name + ":")
    )


    const miniheader = [
        {
            name: "name",
            width: "w-3/7",
            dataKey: "Names"
        },
        {
            name: "id",
            width: "w-3/7",
            dataKey: "ID"
        },
        {
            name: "status",
            width: "w-1/7",
            dataKey: "State"
        }
    ]

    return (
        <div className="env-images-image-actions-wrapper flex flex-col fixed h-full right-0 w-[730px] pt-[10px] pb-[10px] pl-[5px] pr-[5px]">
            <div className="env-images-image-actions-header-wrapper flex flex-row h-[60px] items-center p-[10px] w-full justify-between mb-[22px]">
                <div className="env-images-image-actions-icon-button-wrapper flex flex-row h-[40px] w-[40px] items-center justify-center">
                    <button className="flex items-center justify-center" aria-label="Close image actions" onClick={() => props.imageAction.toggle()}>
                        <FontAwesomeIcon icon={faSquareXmark} />
                    </button>
                </div>
                <div className="flex flex-col min-w-0">
                    <div>IMAGE ACTIONS</div>
                    <div className="truncate" title={name}>{name}</div>
                </div>
            </div>
            <div className="flex flex-row w-full  h-full justify-between">
                <div className="env-images-image-actions-column-wrapper flex flex-col w-16/30 h-full gap-[5px] p-[5px]">
                    <div className=" flex flex-row w-full">DEPENDENT-CONTAINERS:</div>
                    <div className="env-images-image-actions-dependencies-header-wrapper flex flex-row w-full h-[20px] items-center">
                        {miniheader.map((miniObj) => {
                            return (
                                <div key={miniObj.dataKey} className={`${miniObj.width} flex flex-row`}>{miniObj.name}</div>
                            )
                        })}
                    </div>
                    {dependentContainers.map(container => (
                        <div key={container.ID} className="flex flex-row w-full">
                            {miniheader.map(miniObj => (
                                <div key={miniObj.dataKey} className={`${miniObj.width} flex flex-row`}>
                                    {container[miniObj.dataKey]}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="env-images-image-actions-column-wrapper flex flex-col w-13/30 h-full  gap-[5px] p-[5px]">
                    {props.image.map(([sectionName, actionArr]) => (
                        <div key={sectionName} className="env-images-image-actions-group-wrapper flex flex-col w-10/10 justify-between gap-[5px] mb-[5px]">
                            <div className="env-images-image-actions-group-title-wrapper flex flex-row w-full">{sectionName}:</div>
                            {actionArr.map((actionObj) => actionObj.render.single && (
                                <div key={actionObj.name} className="flex flex-row justify-between w-full h-[30px]">
                                    <button className="env-images-image-actions-button-wrapper border-[1px] flex flex-row items-center w-8/10 pl-[5px]"
                                        title={actionObj.title.button}>
                                        {actionObj.name.toUpperCase()}
                                    </button>
                                    <div className="flex flex-row items-center justify-center w-[30px] h-full border-[1px]" title={actionObj.title.single}>?</div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
