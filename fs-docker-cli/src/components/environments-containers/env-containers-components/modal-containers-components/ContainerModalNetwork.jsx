import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    network: "DEFAULT",
    hostname: "",
    domainname: "",
    ipv4: "",
    ipv6: "",
    macAddress: "",
    dns: [],
    dnsSearch: [],
    dnsOptions: [],
    extraHosts: [],
    networkAliases: [],
}

const NetworkContainerConfig = [
    {
        title: "Network Configuration",

        fields: [
            {
                name: "network",
                title: "Network",
                element: "select",
                defaultValue: InputForm.network,
                options: ["DEFAULT", "bridge", "host", "none"]
            },
            { name: "hostname", title: "Hostname", element: "input", type: "text", defaultValue: InputForm.hostname },
            { name: "domainname", title: "Domain Name", element: "input", type: "text", defaultValue: InputForm.domainname },
            { name: "ipv4", title: "IPv4 Address", element: "input", type: "text", defaultValue: InputForm.ipv4 },
            { name: "ipv6", title: "IPv6 Address", element: "input", type: "text", defaultValue: InputForm.ipv6 },
            { name: "macAddress", title: "MAC Address", element: "input", type: "text", defaultValue: InputForm.macAddress }
        ]
    },
    {
        title: "DNS Configuration",

        fields: [
            {
                name: "dns",
                title: "DNS Servers",
                element: "dynamicList",
                defaultValue: InputForm.dns,

                fields: [
                    { name: "address", title: "DNS Address", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "dnsSearch",
                title: "DNS Search Domains",
                element: "dynamicList",
                defaultValue: InputForm.dnsSearch,

                fields: [
                    { name: "domain", title: "Domain", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "dnsOptions",
                title: "DNS Options",
                element: "dynamicList",
                defaultValue: InputForm.dnsOptions,

                fields: [
                    { name: "option", title: "DNS Option", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "extraHosts",
                title: "Additional Hosts",
                element: "dynamicList",
                defaultValue: InputForm.extraHosts,

                fields: [
                    { name: "hostname", title: "Hostname", element: "input", type: "text", defaultValue: "" },
                    { name: "address", title: "IP Address", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    },
    {
        title: "Network Aliases",

        fields: [
            {
                name: "networkAliases",
                title: "Aliases",
                element: "dynamicList",
                defaultValue: InputForm.networkAliases,

                fields: [
                    { name: "alias", title: "Network Alias", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    }
];

export function RenderNetworkContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-network-wrapper" config={NetworkContainerConfig} />
    )
}

RenderNetworkContainerModal.initialForm = InputForm
RenderNetworkContainerModal.config = NetworkContainerConfig
