import { createFileRoute, Link } from "@tanstack/react-router";
import logoMark from "@/assets/logo-compromessa.png";

export const Route = createFileRoute("/conta-b2b")({
  head: () => ({
    meta: [
      { title: "Conta B2B — Escrow + Crédito PicPay · com Promessa" },
      { name: "description", content: "Conta B2B com pagamento em escrow regulamentado e linha de crédito PicPay Empresas para compra de matéria-prima." },
      { property: "og:title", content: "Conta B2B — Escrow + Crédito PicPay" },
      { property: "og:description", content: "Escrow neutro + até R$ 250 mil de crédito PicPay para operar no marketplace com Promessa." },
    ],
  }),
  component: ContaB2B,
});

function ContaB2B() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logoMark} alt="com Promessa" width={36} height={36} className="size-9 object-contain" />
            <span className="font-semibold tracking-tight text-lg leading-none flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-normal">com</span>
              <span className="-mt-0.5">Promessa</span>
            </span>
          </Link>
          <nav className="ml-auto flex items-center gap-5 text-sm font-medium text-muted-foreground">
            <Link to="/" className="hover:text-brand">Catálogo</Link>
            <Link to="/conta-b2b" className="text-brand">Conta B2B</Link>
            <Link to="/cadastro" className="hover:text-brand">Cadastre-se</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-brand mb-4">
            <span className="size-1.5 bg-brand rounded-full" /> Conta B2B · Pagamento Protegido
          </span>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Escrow neutro + <span className="text-brand">crédito PicPay</span> para operar sem medo
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            A Conta B2B da com Promessa segura o dinheiro em uma conta escrow regulamentada e libera o
            vendedor só depois que a mercadoria chega conferida — com opção de crédito PicPay Empresas
            direto no checkout.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <section className="lg:col-span-3 bg-ink text-ink-foreground rounded-2xl p-8">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand">Como funciona o escrow</p>
              <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded bg-brand/15 text-brand">Parceria PicPay</span>
            </div>
            <h2 className="text-2xl font-semibold mb-6">Fluxo em 3 etapas</h2>
            <ol className="space-y-5 mb-8">
              <Step n="1" title="Comprador deposita no escrow" desc="Valor + frete travados em conta neutra com Promessa/PicPay assim que o pedido é fechado." />
              <Step n="2" title="Vendedor envia a carga" desc="Só despacha depois do depósito confirmado. Rastreio em tempo real e seguro incluso." />
              <Step n="3" title="Comprador confere e libera" desc="48h úteis para inspecionar. Ok → escrow paga o vendedor automaticamente. Divergência → mediação com Promessa." />
            </ol>

            <div className="bg-background/5 ring-1 ring-brand/30 rounded-lg p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-brand">Linha de Crédito PicPay Empresas</p>
                <span className="text-[10px] font-mono text-ink-foreground/50">a partir de 2,89% a.m.</span>
              </div>
              <p className="text-sm leading-snug mb-4">
                Pré-aprovação de <span className="font-mono font-semibold text-brand">até R$ 250.000</span> para compras
                de matéria-prima, com parcelamento em até <strong>12x</strong> na fatura PicPay Empresas.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Link to="/cadastro" className="py-3 text-center bg-brand text-brand-foreground rounded-lg text-xs font-medium hover:bg-brand/90">
                  Ativar conta escrow
                </Link>
                <button className="py-3 bg-background/10 ring-1 ring-ink-foreground/20 rounded-lg text-xs font-medium hover:bg-background/15">
                  Simular crédito PicPay
                </button>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-2 grid gap-4 content-start">
            <Card title="Para o comprador" bullets={[
              "Só paga depois da mercadoria conferida",
              "Crédito PicPay direto no checkout",
              "Mediação de divergências pela com Promessa",
              "NF-e e rastreio consolidados",
            ]} />
            <Card title="Para o vendedor" bullets={[
              "Depósito confirmado antes de despachar",
              "Recebimento garantido em D+2 após aceite",
              "Sem risco de calote de comprador informal",
              "Antecipação opcional via PicPay",
            ]} />
            <div className="bg-surface ring-1 ring-border rounded-xl p-5 text-xs text-muted-foreground">
              <p className="text-[10px] font-mono uppercase tracking-widest text-foreground mb-2">Tarifas</p>
              Escrow: <span className="font-mono text-foreground">0,99%</span> por transação ·
              Antecipação: <span className="font-mono text-foreground">1,49% a.m.</span> ·
              Crédito PicPay: <span className="font-mono text-foreground">2,89% a.m.</span>
            </div>
          </aside>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Link to="/cadastro" className="px-5 py-2.5 bg-brand text-brand-foreground rounded-md text-sm font-medium hover:bg-brand/90">
            Abrir Conta B2B
          </Link>
          <Link to="/" className="px-5 py-2.5 ring-1 ring-border rounded-md text-sm font-medium hover:bg-surface">
            Ver catálogo
          </Link>
        </div>
      </main>
    </div>
  );
}

function Step({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <li className="flex gap-4">
      <span className="shrink-0 size-8 rounded-full bg-brand/15 text-brand grid place-items-center font-mono text-sm">{n}</span>
      <div>
        <p className="font-medium mb-1">{title}</p>
        <p className="text-xs text-ink-foreground/60 leading-relaxed">{desc}</p>
      </div>
    </li>
  );
}

function Card({ title, bullets }: { title: string; bullets: string[] }) {
  return (
    <div className="bg-surface ring-1 ring-border rounded-xl p-5">
      <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">{title}</p>
      <ul className="space-y-2 text-sm">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="text-brand mt-1">•</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
