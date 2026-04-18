export default function AdminLoginPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
            <div className="w-full max-w-md rounded-[28px] border border-stone/50 bg-warm p-8 shadow-subtle">
                <p className="text-sm uppercase tracking-[0.18em] text-bronze">Acesso interno</p>
                <h1 className="mt-3 text-4xl text-charcoal">Entrar no painel</h1>

                <form className="mt-8 space-y-4">
                    <div>
                        <label className="mb-2 block text-sm text-graphite">E-mail</label>
                        <input
                            type="email"
                            className="h-12 w-full rounded-xl border border-stone/60 bg-ivory px-4 outline-none transition focus:border-charcoal"
                            placeholder="voce@empresa.com"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-graphite">Senha</label>
                        <input
                            type="password"
                            className="h-12 w-full rounded-xl border border-stone/60 bg-ivory px-4 outline-none transition focus:border-charcoal"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="h-12 w-full rounded-full bg-charcoal text-sm font-medium text-warm transition hover:bg-oliveDeep"
                    >
                        Entrar
                    </button>
                </form>
            </div>
        </div>
    );
}