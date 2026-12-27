import { preview } from "../../../shared/imageCommands.js"

function SummaryRows({ title, rows }) {
    return (
        <section className="flex flex-col gap-1">
            <h4 className="font-semibold">{title}</h4>
            {rows.length === 0 ? <span className="text-neutral-400">None</span> : (
                <dl className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2">
                    {rows.map(({ key, value }, index) => (
                        <div key={index} className="contents">
                            <dt className="text-neutral-300">{key.trim() || "—"}</dt>
                            <dd className="whitespace-pre-wrap">{value || "—"}</dd>
                        </div>
                    ))}
                </dl>
            )}
        </section>
    )
}

export function RenderModalSummary({ resource, groups, args, form, pending, onCreate }) {
    return (
        <div className="flex h-full flex-col gap-4 overflow-y-auto rounded-[10px] border border-[#5d5d6a] bg-[#353437] p-3 wrap-anywhere">
            <h3 className="text-lg font-semibold">{resource} summary</h3>
            {groups.map(group => <SummaryRows key={group.title} {...group} />)}
            {form.errors.length > 0 && (
                <ul role="alert" className="list-inside list-disc text-red-300">
                    {form.errors.map(message => <li key={message}>{message}</li>)}
                </ul>
            )}
            <footer className="mt-auto flex shrink-0 flex-col gap-2 rounded-lg border border-[#5d5d6a] bg-[#28282a] p-3">
                <span>Command preview</span>
                <code className="whitespace-pre-wrap wrap-anywhere">{preview(args)}</code>
                <button type="button" aria-haspopup="dialog" disabled={pending || form.errors.length > 0}
                    onClick={onCreate} className="min-h-[32px] self-end rounded px-3 uppercase disabled:opacity-50">
                    Create {resource}
                </button>
            </footer>
        </div>
    )
}
