function SectionTitle({ subtitle, title }) {
    return (
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
            {subtitle && (
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                    {subtitle}
                </p>
            )}

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {title}
            </h2>

            <div className="h-1 w-12 rounded-full bg-primary" />
        </div>
    );
}

export default SectionTitle;
