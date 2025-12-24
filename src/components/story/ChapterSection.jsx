import { p } from "framer-motion/client";

export default function ChapterSection({ id, chapter, label ,locked }) {
    return (
        <section
            id={id}
            className="relative min-h-dhv px-[6vw] py-24 bg-[rgb(var(--bg))]"
        >

        <div className="mx-auto max-w-[52ch]">
            <p className="text-smm text-[rgb(var(--muted-fg))]">{chapter}</p>

            <h2 className="mt-2 text-3x; tracking-tight text-[rgb(var(--fg))]">
                {label}
            </h2>

            <div className="mt-8 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
                <p className="text-[rgb(var(--muted-fg))]">
                    Content for <strong>{label}</strong> goes here.
                </p>
            </div>

            {locked && (
                <p className="mt-4 text-sm opacity-60">
                    This chapter is locked for now.
                </p>
            )}
        </div>
        </section>
    );
};