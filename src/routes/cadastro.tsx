import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import logoMark from "@/assets/logo-compromessa.png";

export const Route = createFileRoute("/cadastro")({
  head: () => ({
    meta: [
      { title: "Cadastro de Vendedores e Parceiros — com Promessa" },
      { name: "description", content: "Cadastre-se como produtor rural, sucateiro, pequena fábrica, cooperativa, indústria compradora ou parceiro logístico/financeiro na com Promessa." },
      { property: "og:title", content: "Cadastro de Vendedores e Parceiros — com Promessa" },
      { property: "og:description", content: "Junte-se ao marketplace B2B que conecta pequenos produtores a grandes indústrias com escrow e crédito PicPay." },
    ],
  }),
  component: Cadastro,
});

type Perfil =
  | "produtor-rural"
  | "sucateiro"
  | "pequena-fabrica"
  | "cooperativa"
  | "recicladora"
  | "industria-compradora"
  | "revendedor"
  | "parceiro-logistico"
  | "parceiro-financeiro";

type PerfilGroup = "vendedor" | "comprador" | "parceiro";

const PERFIS: { id: Perfil; group: PerfilGroup; title: string; desc: string; badge: string }[] = [
  { id: "produtor-rural",       group: "vendedor",  title: "Produtor Rural",         desc: "Sítios, chácaras, fazendas — óleos, sebos, grãos, resíduos agro.", badge: "Vender" },
  { id: "sucateiro",            group: "vendedor",  title: "Sucateiro",              desc: "Ferro-velho, coleta e triagem informal de metais e plásticos.",     badge: "Vender" },
  { id: "pequena-fabrica",      group: "vendedor",  title: "Pequena Fábrica / ME",   desc: "Micro-indústrias com sobras, refugos e lotes de produção.",         badge: "Vender" },
  { id: "cooperativa",          group: "vendedor",  title: "Cooperativa",            desc: "Cooperativas de catadores, recicladores e produtores familiares.",  badge: "Vender" },
  { id: "recicladora",          group: "vendedor",  title: "Recicladora",            desc: "Recicladoras que transformam e revendem em lotes maiores.",         badge: "Vender" },
  { id: "industria-compradora", group: "comprador", title: "Grande Indústria",       desc: "Indústria consumidora de matéria-prima em grande volume.",          badge: "Comprar" },
  { id: "revendedor",           group: "comprador", title: "Revendedor / Trader",    desc: "Compra para redirecionar a outros compradores finais.",             badge: "Comprar" },
  { id: "parceiro-logistico",   group: "parceiro",  title: "Parceiro Logístico",     desc: "Transportadoras e armazéns para simulação e execução de frete.",    badge: "Parceiro" },
  { id: "parceiro-financeiro",  group: "parceiro",  title: "Parceiro Financeiro",    desc: "Instituições de crédito e escrow (ex.: PicPay, bancos, fintechs).", badge: "Parceiro" },
];

function Cadastro() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    razao: "",
    fantasia: "",
    docTipo: "cnpj" as "cnpj" | "cpf",
    doc: "",
    ie: "",
    responsavel: "",
    email: "",
    telefone: "",
    cep: "",
    cidade: "",
    uf: "",
    endereco: "",
    categorias: [] as string[],
    volumeMensal: "",
    descricao: "",
    aceite: false,
  });

  const CATS = ["Plásticos Reciclados", "Sucata Metálica", "Óleos & Sebos", "Papel & Celulose", "Agro & Pecuária", "Têxteis", "Vidro", "Eletrônicos"];

  const isVendedor = perfil && PERFIS.find((p) => p.id === perfil)?.group === "vendedor";
  const isComprador = perfil && PERFIS.find((p) => p.id === perfil)?.group === "comprador";
  const isParceiro = perfil && PERFIS.find((p) => p.id === perfil)?.group === "parceiro";

  function toggleCat(c: string) {
    setForm((f) => ({
      ...f,
      categorias: f.categorias.includes(c) ? f.categorias.filter((x) => x !== c) : [...f.categorias, c],
    }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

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
            <Link to="/cadastro" className="text-brand">Cadastro</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-brand mb-4">
            <span className="size-1.5 bg-brand rounded-full" /> Cadastro · Vendedores, Compradores e Parceiros
          </span>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Entre para o marketplace <span className="text-brand">com Promessa</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Somos ponte entre o <strong className="text-foreground font-medium">pequeno produtor informal</strong> e a
            <strong className="text-foreground font-medium"> grande indústria compradora</strong>. Cadastre-se em minutos,
            passe pela verificação e comece a operar com escrow e crédito PicPay.
          </p>
        </div>

        {submitted ? (
          <div className="bg-surface ring-1 ring-border rounded-xl p-10 text-center">
            <div className="size-14 rounded-full bg-brand/15 grid place-items-center mx-auto mb-4">
              <div className="size-6 rounded-full bg-brand" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Cadastro recebido</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Nossa equipe de verificação vai analisar seus dados e documentos em até <strong className="text-foreground">48h úteis</strong>.
              Você receberá um e-mail em <span className="font-mono text-foreground">{form.email || "seu e-mail"}</span> com o status.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-brand-foreground rounded-md text-sm font-medium hover:bg-brand/90">
              Voltar ao catálogo
            </Link>
          </div>
        ) : (
          <>
            {/* Stepper */}
            <div className="flex items-center gap-3 mb-8 text-xs font-mono uppercase tracking-wider">
              {[
                { n: 1, l: "Perfil" },
                { n: 2, l: "Dados" },
                { n: 3, l: "Revisão" },
              ].map((s, i) => (
                <div key={s.n} className="flex items-center gap-3">
                  <div className={`flex items-center gap-2 ${step >= (s.n as 1 | 2 | 3) ? "text-brand" : "text-muted-foreground"}`}>
                    <span className={`size-6 grid place-items-center rounded-full ring-1 ${step >= (s.n as 1 | 2 | 3) ? "bg-brand text-brand-foreground ring-brand" : "ring-border"}`}>
                      {s.n}
                    </span>
                    <span>{s.l}</span>
                  </div>
                  {i < 2 && <span className="w-8 h-px bg-border" />}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Qual é o seu perfil?</h2>
                {(["vendedor", "comprador", "parceiro"] as PerfilGroup[]).map((g) => (
                  <div key={g} className="mb-6">
                    <div className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">
                      {g === "vendedor" ? "Quero vender (pequenos produtores)" : g === "comprador" ? "Quero comprar (indústrias e revenda)" : "Sou parceiro"}
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {PERFIS.filter((p) => p.group === g).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPerfil(p.id)}
                          className={`text-left p-4 rounded-lg ring-1 transition-all ${perfil === p.id ? "ring-brand bg-brand/5" : "ring-border bg-surface hover:ring-foreground/30"}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{p.title}</span>
                            <span className={`text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded ${p.group === "vendedor" ? "bg-brand/15 text-brand" : p.group === "comprador" ? "bg-foreground/10 text-foreground" : "bg-muted text-muted-foreground"}`}>
                              {p.badge}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex justify-end">
                  <button
                    disabled={!perfil}
                    onClick={() => setStep(2)}
                    className="px-5 py-2.5 bg-brand text-brand-foreground rounded-md text-sm font-medium hover:bg-brand/90 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continuar →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="grid gap-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={isParceiro ? "Razão social" : isComprador ? "Razão social" : "Razão social ou nome"} required>
                    <input required value={form.razao} onChange={(e) => setForm({ ...form, razao: e.target.value })} className="input" />
                  </Field>
                  <Field label="Nome fantasia / apelido">
                    <input value={form.fantasia} onChange={(e) => setForm({ ...form, fantasia: e.target.value })} className="input" />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Documento" required>
                    <select value={form.docTipo} onChange={(e) => setForm({ ...form, docTipo: e.target.value as "cnpj" | "cpf" })} className="input">
                      <option value="cnpj">CNPJ</option>
                      <option value="cpf">CPF (produtor informal)</option>
                    </select>
                  </Field>
                  <Field label={form.docTipo === "cnpj" ? "CNPJ" : "CPF"} required>
                    <input required value={form.doc} onChange={(e) => setForm({ ...form, doc: e.target.value })} placeholder={form.docTipo === "cnpj" ? "00.000.000/0000-00" : "000.000.000-00"} className="input font-mono" />
                  </Field>
                  <Field label="IE / Inscrição">
                    <input value={form.ie} onChange={(e) => setForm({ ...form, ie: e.target.value })} placeholder="Isento" className="input font-mono" />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Responsável" required>
                    <input required value={form.responsavel} onChange={(e) => setForm({ ...form, responsavel: e.target.value })} className="input" />
                  </Field>
                  <Field label="E-mail" required>
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
                  </Field>
                  <Field label="Telefone / WhatsApp" required>
                    <input required value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} placeholder="(11) 90000-0000" className="input font-mono" />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-4 gap-4">
                  <Field label="CEP" required>
                    <input required value={form.cep} onChange={(e) => setForm({ ...form, cep: e.target.value })} placeholder="00000-000" className="input font-mono" />
                  </Field>
                  <Field label="Cidade" required>
                    <input required value={form.cidade} onChange={(e) => setForm({ ...form, cidade: e.target.value })} className="input" />
                  </Field>
                  <Field label="UF" required>
                    <input required maxLength={2} value={form.uf} onChange={(e) => setForm({ ...form, uf: e.target.value.toUpperCase() })} className="input font-mono uppercase" />
                  </Field>
                  <Field label="Endereço">
                    <input value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} className="input" />
                  </Field>
                </div>

                {(isVendedor || isComprador) && (
                  <Field label={isVendedor ? "Categorias que você produz / vende" : "Categorias que você compra"}>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {CATS.map((c) => (
                        <button
                          type="button"
                          key={c}
                          onClick={() => toggleCat(c)}
                          className={`text-xs px-3 py-1.5 rounded-full ring-1 transition-colors ${form.categorias.includes(c) ? "bg-brand text-brand-foreground ring-brand" : "bg-surface ring-border text-muted-foreground hover:text-foreground"}`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </Field>
                )}

                {(isVendedor || isComprador) && (
                  <Field label={isVendedor ? "Volume mensal de venda estimado" : "Volume mensal de compra estimado"}>
                    <select value={form.volumeMensal} onChange={(e) => setForm({ ...form, volumeMensal: e.target.value })} className="input">
                      <option value="">Selecione…</option>
                      <option>Até 1 ton / mês</option>
                      <option>1 – 10 ton / mês</option>
                      <option>10 – 50 ton / mês</option>
                      <option>50 – 200 ton / mês</option>
                      <option>Acima de 200 ton / mês</option>
                    </select>
                  </Field>
                )}

                <Field label={isParceiro ? "Descreva sua operação e área de cobertura" : "Conte um pouco sobre sua operação"}>
                  <textarea rows={4} value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} className="input resize-none" />
                </Field>

                <div className="flex items-center justify-between pt-2">
                  <button type="button" onClick={() => setStep(1)} className="text-sm text-muted-foreground hover:text-foreground">← Voltar</button>
                  <button type="submit" className="px-5 py-2.5 bg-brand text-brand-foreground rounded-md text-sm font-medium hover:bg-brand/90">Revisar →</button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={submit} className="grid gap-6">
                <div className="bg-surface ring-1 ring-border rounded-xl p-6 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                  <Row k="Perfil" v={PERFIS.find((p) => p.id === perfil)?.title ?? "—"} />
                  <Row k="Razão social" v={form.razao} />
                  <Row k={form.docTipo === "cnpj" ? "CNPJ" : "CPF"} v={form.doc} mono />
                  <Row k="Responsável" v={form.responsavel} />
                  <Row k="E-mail" v={form.email} />
                  <Row k="Telefone" v={form.telefone} mono />
                  <Row k="Cidade / UF" v={`${form.cidade}${form.cidade && form.uf ? " / " : ""}${form.uf}`} />
                  <Row k="CEP" v={form.cep} mono />
                  {form.categorias.length > 0 && <Row k="Categorias" v={form.categorias.join(", ")} span />}
                  {form.volumeMensal && <Row k="Volume mensal" v={form.volumeMensal} />}
                </div>

                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input required type="checkbox" checked={form.aceite} onChange={(e) => setForm({ ...form, aceite: e.target.checked })} className="mt-1" />
                  <span>
                    Declaro que os dados são verdadeiros e concordo com os <a href="#" className="text-brand hover:underline">Termos de Uso</a>,
                    a <a href="#" className="text-brand hover:underline">Política de Escrow</a> e o compartilhamento com o parceiro financeiro
                    <strong className="text-foreground"> PicPay</strong> para análise de crédito.
                  </span>
                </label>

                <div className="flex items-center justify-between">
                  <button type="button" onClick={() => setStep(2)} className="text-sm text-muted-foreground hover:text-foreground">← Editar dados</button>
                  <button type="submit" className="px-6 py-2.5 bg-brand text-brand-foreground rounded-md text-sm font-medium hover:bg-brand/90">
                    Enviar cadastro
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </main>

      <style>{`
        .input {
          width: 100%;
          background: var(--color-surface, hsl(var(--surface)));
          border: 1px solid hsl(var(--border));
          border-radius: 0.375rem;
          padding: 0.55rem 0.75rem;
          font-size: 0.875rem;
          color: hsl(var(--foreground));
          outline: none;
        }
        .input:focus { border-color: hsl(var(--brand, 152 55% 40%)); box-shadow: 0 0 0 2px hsl(var(--brand, 152 55% 40%) / 0.15); }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
        {label}{required && <span className="text-brand"> *</span>}
      </span>
      {children}
    </label>
  );
}

function Row({ k, v, mono, span }: { k: string; v: string; mono?: boolean; span?: boolean }) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{k}</div>
      <div className={`text-foreground ${mono ? "font-mono" : ""}`}>{v || "—"}</div>
    </div>
  );
}
