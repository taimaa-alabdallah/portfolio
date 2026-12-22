function InfoCard({ icon: Icon, title, description }) {
    return (
        <div className="flex items-start gap-4 rounded-xl border border-slate-700 bg-slate-900 p-5 transition-colors duration-300 hover:border-teal-500/60">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400">
                <Icon size={24} aria-hidden="true" />
            </div>

            <div className="space-y-1">
                <h3 className="text-lg font-semibold text-white">{title}</h3>

                <p className="text-sm leading-relaxed text-slate-400">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default InfoCard;
