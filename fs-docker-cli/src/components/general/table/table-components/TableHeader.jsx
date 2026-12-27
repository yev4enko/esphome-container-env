export function RenderContentTableHeader({ header }) {
    return (
        <div className="flex flex-row h-[40px] w-full ">
            {header.map((renderObj, index) => {
                return (
                    <div key={index} className={`flex flex-row items-center ${renderObj.width} pl-[10px]`}>
                        <renderObj.element type={renderObj.type}>{renderObj.element === "input" ? null :renderObj.name}</renderObj.element>
                    </div>
                )
            })}
        </div>
    )
}