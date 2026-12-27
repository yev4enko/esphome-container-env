export const envVolumeRenderObj = [
    { name: "NAME", element: "div", type: "text", width: "w-1/10", dataKey: "Name" },
    { name: "SIZE", element: "div", type: "text", width: "w-1/10", dataKey: "Size" },
    { name: "DRIVER", element: "div", type: "text", width: "w-1/10", dataKey: "Driver" },
    { name: "SCOPE", element: "div", type: "text", width: "w-1/10", dataKey: "Scope" },
    { name: "MOUNTPOINT", element: "div", type: "text", width: "w-3/10", dataKey: "Mountpoint" },
    { name: "LABELS", element: "div", type: "text", width: "w-3/10", dataKey: "Labels" },
];

export const envImageRenderObj = [
    { name: "NAME", element: "div", type: "text", width: "w-2/8", dataKey: "Repository" },
    { name: "CONTAINERS", element: "div", type: "text", width: "w-1/6", dataKey: "Containers" },
    { name: "SIZE", element: "div", type: "text", width: "w-1/12", dataKey: "Size" },
    { name: "TAG", element: "div", type: "text", width: "w-1/6", dataKey: "Tag" },
    { name: "CREATED AT", element: "div", type: "text", width: "w-2/6", dataKey: "CreatedAt" },
];

export const envComposeRenderObj = [
    { name: "CHECKBOX", element: "input", type: "checkbox", width: "w-[40px]", dataKey: "checked" },
    { name: "NAME", element: "div", type: "text", width: "w-2/6", dataKey: "Name" },
    { name: "STATUS", element: "div", type: "text", width: "w-1/6", dataKey: "Status" },
    { name: "CONFIG FILES", element: "div", type: "text", width: "w-3/6", dataKey: "ConfigFiles" },
];

export const envContainerRenderObj = [
    { name: "CHECKBOX", element: "input", type: "checkbox", width: "w-[40px]", dataKey: "checked" },
    { name: "NAME", element: "div", type: "text", width: "w-2/10", dataKey: "Names" },
    { name: "STATUS", element: "div", type: "text", width: "w-1/10", dataKey: "Status" },
    { name: "IMAGE", element: "div", type: "text", width: "w-1/10", dataKey: "Image" },
    { name: "RUNNING", element: "div", type: "text", width: "w-1/10", dataKey: "RunningFor" },
    { name: "NETWORKS", element: "div", type: "text", width: "w-1/10", dataKey: "Networks" },
    { name: "MOUNTS", element: "div", type: "text", width: "w-2/10", dataKey: "Mounts" },
    { name: "PORTS", element: "div", type: "text", width: "w-2/10", dataKey: "Ports" },
];