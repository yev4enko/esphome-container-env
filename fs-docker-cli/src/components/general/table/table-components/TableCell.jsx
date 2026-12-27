export function RenderContentTableCell({ cellData, cellRender, rightNavObjOptions }) {
    return (
        <div className="flex flex-row h-[50px] w-full border-[1px]">
            {cellRender.map((cellRenderObj, index) => {
                return (
                    <div key={index} className={`flex flex-row items-center ${cellRenderObj.width} pl-[10px] overflow-hidden ${cellRenderObj.type === "checkbox" && "flex items-center justify-center"}`}>
                        {cellRenderObj.name === "NAME"
                            ? <cellRenderObj.element
                                type={cellRenderObj.type}
                                onClick={() => {
                                    rightNavObjOptions.setObj(cellData)
                                }} className="shrink-0 overflow-hidden">
                                <RenderContainerNameID obj={cellData} keys={[cellRenderObj.dataKey, "ID"]} ></RenderContainerNameID>
                            </cellRenderObj.element>
                            : <cellRenderObj.element type={cellRenderObj.type} className={`shrink-0 overflow-hidden`}>{cellData[cellRenderObj.dataKey] === "" ? "NONE" : cellData[cellRenderObj.dataKey]}</cellRenderObj.element>}
                    </div>
                )
            })}
        </div>
    )
}

function RenderContainerNameID({ obj, keys }) {
    return (
        <div className="flex flex-col w-full h-full">
            {keys.map((key) => {
                return (
                    <div className="flex flex-row">
                        {obj[key]}
                    </div>
                )
            })}
        </div>
    )
}