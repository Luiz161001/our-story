export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-8 shadow-sm">
        <div className="min-h-[40vh] flex flex-col justify-center gap-4">
          <p className="text-sm tracking-wide text-[rgb(var(--muted))]">
            A little website for us
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            Our Story, in moments.
          </h1>

          <p className="max-w-2xl text-[rgb(var(--muted))]">
            Timeline, memories, and the small things that became everything.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button className="px-5 py-2.5 rounded-full bg-[rgb(var(--text))] text-[rgb(var(--bg))] text-sm font-medium">
              Start the timeline
            </button>
            <button className="px-5 py-2.5 rounded-full border border-[rgb(var(--border))] text-sm font-medium hover:bg-[rgb(var(--bg))]">
              Add a memory
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
