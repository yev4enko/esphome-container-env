import { useState, useEffect, useMemo } from "react"
import { createBrowserRouter, Link, RouterProvider } from "react-router"

import {
    container,
    image,
    volume,
    createDockerDashboard,
    createDockerData,
} from "./components/general/actions-objects/actionsObj.js"

import { RenderEnvContainers } from "./components/environments-containers/EnvContainers.jsx"
import { RenderEnvImages } from "./components/environment-images/EnvImages.jsx"
import { RenderEnvVolumes } from "./components/environments-volumes/EnvVolumes.jsx"

import RenderMainPage from "./components/MainPage.jsx"

import { RenderDashboard } from "./components/dashboard/Dashboard.jsx"

function createRefresher(fetchData, setData) {
    let latestRequest = 0
    return async () => {
        const request = ++latestRequest
        const data = await fetchData()
        // A slower request must not overwrite a newer refresh.
        if (request === latestRequest) setData(data)
        return data
    }
}

export default function RenderApp() {

    const [containerInformation, setContainerInformation] = useState([])
    const [composeInformation, setComposeInformation] = useState([])
    const [imageInformation, setImageInformation] = useState([])
    const [volumeInformation, setVolumeInformation] = useState([])
    const [dockerEngineStatus, setDockerEngineStatus] = useState(false)

    const [deviceStaticInformation, setDeviceStaticInformation] = useState({})
    const [deviceDynamicInformation, setDeviceDynamicInformation] = useState({})

    const refresher = useMemo(() => ({
        container: createRefresher(() => window.dockerFlaggedAPI.information({ container: true }), setContainerInformation),
        image: createRefresher(() => window.dockerFlaggedAPI.information({ image: true }), setImageInformation),
        volume: createRefresher(() => window.dockerFlaggedAPI.information({ volume: true }), setVolumeInformation),
        dockerEngine: createRefresher(() => window.dockerEngineAPI.status(), setDockerEngineStatus),
        deviceDynamic: createRefresher(() => window.systemAPI.dynamic(), setDeviceDynamicInformation),
    }), [])

    useEffect(() => {
        refresher.container().catch(console.error)
        refresher.volume().catch(console.error)
        refresher.image().catch(console.error)
        refresher.dockerEngine().catch(console.error)
        window.dockerFlaggedAPI.information({ compose: true }).then(setComposeInformation).catch(console.error)
        window.systemAPI.static().then(setDeviceStaticInformation).catch(console.error)
    }, [refresher])

    useEffect(() => {
        let timeout
        function poll() {
            refresher.deviceDynamic().catch(console.error)
            timeout = setTimeout(poll, 6000)
        }
        poll()
        return () => clearTimeout(timeout)
    }, [refresher])

    const docker = {
        status: {
            title: "Docker Engine Status",
            fn: dockerEngineStatus,
        },
        toggle: {
            title: "Toggle Docker Engine",
            fn: async () => dockerEngineStatus
                ? await window.dockerEngineAPI.stop()
                : await window.dockerEngineAPI.start(),
        },
    }

    const dockerData = createDockerData({
        containerInformation,
        imageInformation,
        volumeInformation,
        composeInformation,
        deviceStaticInformation,
        deviceDynamicInformation,
    })
    const dockerDashboard = createDockerDashboard(dockerData)

    const router = createBrowserRouter([
        {
            path: '/',
            element: <RenderMainPage docker={docker} refresher={refresher} />,
            errorElement: <div className="flex flex-row w-full h-[50px] items-center justify-center">U have reached a non-existing element, click <span><Link className="bg-red-600 text-white pl-[10px] pr-[10px]" to={"/"}>HERE</Link></span> to go to About page!
            </div>,
            children: [
                {  //v:0.3 server user
                    path: "user",
                    element: <div>RenderUserInformation</div>
                },

                { //debug
                    path: 'about',
                    element: <div>ABOUT</div>
                },
                {
                    path: 'dashboard',
                    element: <RenderDashboard dockerData={dockerData} dockerDashboard={dockerDashboard} />
                },
                {
                    path: "compose",
                    element: <div>COMPOSE</div>,
                },
                {
                    path: "containers",
                    element: <RenderEnvContainers actions={container} container={container} dockerData={dockerData} refresher={refresher}></RenderEnvContainers>,
                },
                {
                    path: "images",
                    element: <RenderEnvImages actions={image} image={image} dockerData={dockerData} refresher={refresher} container={container}></RenderEnvImages>,
                },
                {
                    path: "volumes",
                    element: <RenderEnvVolumes actions={volume}  dockerData={dockerData} refresher={refresher} ></RenderEnvVolumes>,
                },
                {
                    path: 'terminals',
                    element: <div>TERMINALS</div>,

                },
            ]
        }
    ])

    return (
        <>
            <RouterProvider router={router}></RouterProvider>
        </>
    )
}
