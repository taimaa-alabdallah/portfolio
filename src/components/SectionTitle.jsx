function SectionTitle({ subtitle, title }) {
    return (
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
            {subtitle && (
                <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
                    {subtitle}
                </p>
            )}

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
            </h2>

            <div className="h-1 w-12 rounded-full bg-teal-400" />
        </div>
    );
}

export default SectionTitle;
