export default function AdminDashboardPage() {
    return (
        <div className="space-y-4">
            <p className="text-sm text-graphite">Visão geral</p>
            <h2 className="text-3xl text-charcoal">Dashboard</h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-stone/50 bg-warm p-5">Total de imóveis</div>
                <div className="rounded-2xl border border-stone/50 bg-warm p-5">Destaques</div>
                <div className="rounded-2xl border border-stone/50 bg-warm p-5">Leads</div>
                <div className="rounded-2xl border border-stone/50 bg-warm p-5">Mais vistos</div>
            </div>
        </div>
    );
}