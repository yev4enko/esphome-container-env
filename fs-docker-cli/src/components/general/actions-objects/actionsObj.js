export const container = [
    [
        "INFORMATION",
        [
            {
                name: "stats",
                actionsub: true,
                modal: false,
                title: {
                    button: "Container Statistics.",
                    multiple: "Get statistics for selected containers.",
                    single: "Get statistics for selected container. Opens Sub Action menu.",
                },
                render: {
                    single: true,
                    multiple: false,
                },
                fn: (name) => window.dockerContainerAPI.stats(name),
            },
        ],
    ],
    [
        "CONFIGURATION",
        [
            {
                name: "rename",
                actionsub: true,
                modal: false,
                title: {
                    button: "Rename Container.",
                    multiple: "Rename is available for a single container only.",
                    single: "Rename selected container. Opens Sub Action menu.",
                },
                render: {
                    single: true,
                    multiple: false,
                },
                fn: (name, newName) => window.dockerContainerAPI.rename(name, newName),
            },
        ],
    ],
    [
        "ACTIONS",
        [
            {
                name: "start",
                actionsub: false,
                modal: false,
                title: {
                    button: "Start Container.",
                    multiple: "Start selected containers.",
                    single: "Start selected container. ",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerContainerAPI.start(name),
            },
            {
                name: "stop",
                actionsub: false,
                modal: false,
                title: {
                    button: "Stop Container.",
                    multiple: "Stop selected containers.",
                    single: "Stop selected container.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerContainerAPI.stop(name),
            },
            {
                name: "pause",
                actionsub: false,
                modal: false,
                title: {
                    button: "Pause Container.",
                    multiple: "Pause selected containers.",
                    single: "Pause selected container.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerContainerAPI.pause(name),
            },
            {
                name: "unpause",
                actionsub: false,
                modal: false,
                title: {
                    button: "Unpause Container.",
                    multiple: "Resume selected containers.",
                    single: "Resume selected container.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerContainerAPI.unpause(name),
            },
            {
                name: "kill",
                actionsub: false,
                modal: false,
                title: {
                    button: "Kill Container.",
                    multiple: "Force stop selected containers.",
                    single: "Force stop selected container.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerContainerAPI.kill(name),
            },
        ],
    ],
    [
        "DESTRUCTIVE ACTIONS",
        [
            {
                name: "remove",
                actionsub: false,
                modal: true,
                title: {
                    button: "Remove Container.",
                    multiple: "Remove selected containers.",
                    single: "Remove selected container.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerContainerAPI.remove(name),
            },
            {
                name: "forceRemove",
                actionsub: false,
                modal: true,
                title: {
                    button: "Force Remove Container.",
                    multiple: "Force remove selected containers.",
                    single: "Force remove selected container.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerContainerAPI.forceRemove(name),
            },
            {
                name: "prune",
                actionsub: false,
                modal: true,
                title: {
                    button: "Prune Containers.",
                    multiple: "Remove all stopped containers.",
                    single: "Remove all stopped containers.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: () => window.dockerContainerAPI.prune(),
            },
        ],
    ],
];

export const image = [
    [
        "INFORMATION",
        [
            {
                name: "inspect",
                modal: false,
                title: {
                    button: "Inspect Image.",
                    multiple: "Inspect selected images.",
                    single: "Inspect selected image.",
                },
                render: {
                    single: true,
                    multiple: false,
                },
                fn: (name) => window.dockerImageAPI.inspect(name),
            },
        ],
    ],
    [
        "DESTRUCTIVE ACTIONS",
        [
            {
                name: "remove",
                modal: true,
                title: {
                    button: "Remove Image.",
                    multiple: "Remove selected images.",
                    single: "Remove selected image.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerImageAPI.remove(name),
            },
            {
                name: "forceRemove",
                modal: true,
                title: {
                    button: "Force Remove Image.",
                    multiple: "Force remove selected images.",
                    single: "Force remove selected image.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerImageAPI.forceRemove(name),
            },
            {
                name: "prune",
                modal: true,
                title: {
                    button: "Prune Images.",
                    multiple: "Remove dangling images.",
                    single: "Remove dangling images.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: () => window.dockerImageAPI.prune(),
            },
        ],
    ],
];

export const volume = [
    [
        "INFORMATION",
        [
            {
                name: "inspect",
                actionsub: true,
                modal: false,
                title: {
                    button: "Inspect Volume.",
                    multiple: "Inspect is available for a single volume only.",
                    single: "Inspect selected volume.",
                },
                render: {
                    single: true,
                    multiple: false,
                },
                fn: (name) => window.dockerVolumeAPI.inspect(name),
            },
        ],
    ],
    [
        "DESTRUCTIVE ACTIONS",
        [
            {
                name: "remove",
                actionsub: false,
                modal: true,
                title: {
                    button: "Remove Volume.",
                    multiple: "Remove selected volumes.",
                    single: "Remove selected volume.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: (name) => window.dockerVolumeAPI.remove(name),
            },
            {
                name: "prune",
                actionsub: false,
                modal: true,
                title: {
                    button: "Prune Volumes.",
                    multiple: "Remove unused local volumes.",
                    single: "Remove unused local volumes.",
                },
                render: {
                    single: true,
                    multiple: true,
                },
                fn: () => window.dockerVolumeAPI.prune(),
            },
        ],
    ],
];

export function createDockerDashboard({ container, image, volume }) {
    return [
        // CONTAINERS
        {
            name: "containers",
            title: "TITLE",

            information: container.information.map((containerObj) => ({
                ...containerObj,
                open: false,
                stats: [],
            })),

            actions: {
                stats: async (name) => {
                    return await window.dockerContainerAPI.stats(name)
                },
                start: async (name) => {
                    return await window.dockerContainerAPI.start(name)
                },
                stop: async (name) => {
                    return await window.dockerContainerAPI.stop(name)
                },
                restart: async (name) => {
                    return await window.dockerContainerAPI.restart(name)
                }
            },

        },

        // IMAGES
        {
            name: "images",
            title: "TITLE",

            information: image.information.map((imageObj) => ({
                ...imageObj,
                open: false
            })),

            actions: {
                inspect: async () => { }
            }
        },

        // VOLUMES
        {
            name: "volumes",
            title: "TITLE",

            information: volume.information.map((volumeObj) => ({
                ...volumeObj,
                open: false
            })),

            actions: {
                inspect: async () => { }
            }

        },
    ];
}

export function createDockerData({
    containerInformation,
    imageInformation,
    volumeInformation,
    composeInformation,
    deviceStaticInformation,
    deviceDynamicInformation,
}) {
    return {
        container: {
            name: "container",
            title: "",
            information: containerInformation,
        },
        volume: {
            name: "volume",
            title: ",",
            information: volumeInformation,
        },
        image: {
            name: "volume",
            title: ",",
            information: imageInformation,
        },
        compose: {
            name: "volume",
            title: ",",
            information: composeInformation,
        },
        pc: {
            static: deviceStaticInformation,
            dynamic: deviceDynamicInformation
        }
    };
}
