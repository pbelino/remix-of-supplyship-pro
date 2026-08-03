import { createFileRoute, Link } from "@tanstack/react-router";
import logoMark from "@/assets/logo-compromessa.png";
import { useMemo, useState } from "react";

import heroImg from "@/assets/hero-warehouse.jpg";
import prodResina from "@/assets/prod-resina.jpg";
import prodAlcool from "@/assets/prod-alcool.jpg";
import prodAluminio from "@/assets/prod-aluminio.jpg";
import prodDetergente from "@/assets/prod-detergente.jpg";
import prodPapelao from "@/assets/prod-papelao.jpg";
import prodLuvas from "@/assets/prod-luvas.jpg";
import prodOleo from "@/assets/prod-oleo.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "com Promessa — Marketplace B2B de Matéria-Prima com Escrow + Crédito PicPay" },
      { name: "description", content: "Marketplace que conecta produtores rurais, sucateiros e pequenas fábricas a indústrias e revendedores. Pagamento em conta escrow, frete simulado e linha de crédito PicPay para compra de insumos." },
      { property: "og:title", content: "com Promessa — Marketplace B2B de Matéria-Prima" },
      { property: "og:description", content: "Compre direto de produtores informais com escrow e crédito PicPay. Negócio com Promessa." },
    ],
  }),
  component: Index,
});

type Seller = {
  id: string;
  name: string;
  type: "Produtor Rural" | "Sucateiro" | "Pequena Fábrica" | "Cooperativa" | "Recicladora";
  city: string;
  uf: string;
  rating: number;
  deals: number;
  verified: boolean;
  initials: string;
};

const SELLERS: Record<string, Seller> = {
  s1: { id: "s1", name: "Sítio Boa Vista — Sr. Jorge",      type: "Produtor Rural",  city: "Itapeva",         uf: "SP", rating: 4.9, deals: 184, verified: true,  initials: "SJ" },
  s2: { id: "s2", name: "Sucata do Bairro — Cláudio M.",    type: "Sucateiro",       city: "Diadema",         uf: "SP", rating: 4.7, deals: 412, verified: true,  initials: "CM" },
  s3: { id: "s3", name: "Fábrica Inova Plast (5 func.)",    type: "Pequena Fábrica", city: "Joinville",       uf: "SC", rating: 4.8, deals: 96,  verified: true,  initials: "IP" },
  s4: { id: "s4", name: "Coop. Recicla Verde",              type: "Cooperativa",     city: "Belo Horizonte",  uf: "MG", rating: 4.6, deals: 233, verified: true,  initials: "RV" },
  s5: { id: "s5", name: "Dona Maria — Óleos & Sebos",       type: "Produtor Rural",  city: "Ribeirão Preto",  uf: "SP", rating: 4.9, deals: 71,  verified: false, initials: "DM" },
  s6: { id: "s6", name: "Recicladora Norte Ltda — ME",      type: "Recicladora",     city: "Manaus",          uf: "AM", rating: 4.5, deals: 158, verified: true,  initials: "RN" },
};


type Product = {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  moq: number;
  weightKg: number;
  stock: "Disponível" | "Sob consulta" | "Pouco estoque";
  image: string;
  sellerId: string;
};

const PRODUCTS: Product[] = [
  { id: "1", sku: "PL-0922", name: "Resina ABS Reciclada — Moída",                category: "Plásticos Reciclados", price: 6.8,  unit: "kg",     moq: 300, weightKg: 1,    stock: "Disponível",     image: prodResina,     sellerId: "s3" },
  { id: "2", sku: "OL-4410", name: "Óleo de Cozinha Usado — Coletado",             category: "Óleos & Sebos",        price: 3.2,  unit: "L",      moq: 200, weightKg: 0.92, stock: "Disponível",     image: prodAlcool,     sellerId: "s5" },
  { id: "3", sku: "MT-1122", name: "Sucata de Alumínio — Bloco Prensado",          category: "Sucata Metálica",      price: 11.4, unit: "kg",     moq: 100, weightKg: 1,    stock: "Disponível",     image: prodAluminio,   sellerId: "s2" },
  { id: "4", sku: "AG-8822", name: "Sebo Bovino Bruto — Bombona 50L",              category: "Agro & Pecuária",      price: 4.6,  unit: "kg",     moq: 250, weightKg: 1,    stock: "Sob consulta",   image: prodDetergente, sellerId: "s1" },
  { id: "5", sku: "PP-3301", name: "Aparas de Papelão — Fardo 200kg",              category: "Papel & Celulose",     price: 0.95, unit: "kg",     moq: 600, weightKg: 1,    stock: "Disponível",     image: prodPapelao,    sellerId: "s4" },
  { id: "6", sku: "PL-7711", name: "Sucata de PEAD — Embalagens Lavadas",          category: "Plásticos Reciclados", price: 4.1,  unit: "kg",     moq: 400, weightKg: 1,    stock: "Pouco estoque",  image: prodLuvas,      sellerId: "s6" },
  { id: "7", sku: "OL-2240", name: "Óleo Lubrificante Usado — Tambor 200L",        category: "Óleos & Sebos",        price: 580,  unit: "tambor", moq: 2,   weightKg: 180,  stock: "Disponível",     image: prodOleo,       sellerId: "s2" },
  { id: "8", sku: "PL-0930", name: "Polietileno HDPE Moído — Saco 25kg",           category: "Plásticos Reciclados", price: 5.2,  unit: "kg",     moq: 500, weightKg: 1,    stock: "Disponível",     image: prodResina,     sellerId: "s3" },
];

const CATEGORIES = ["Todos", "Plásticos Reciclados", "Sucata Metálica", "Óleos & Sebos", "Papel & Celulose", "Agro & Pecuária"] as const;

type CartItem = { product: Product; qty: number };

type FreightOption = { carrier: string; eta: string; price: number | "FREE"; note: string; highlight?: boolean };

const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

function calcFreight(cep: string, weightKg: number): FreightOption[] {
  const digits = cep.replace(/\D/g, "").padEnd(8, "0");
  const prefix = parseInt(digits.slice(0, 5) || "0", 10);
  // distância simulada por faixa de CEP a partir de São Paulo (0xxxx)
  const distFactor = 1 + Math.abs(prefix - 1310) / 9000; // 1.0 ~ 11
  const base = Math.max(35, weightKg * 0.9 * distFactor);
  const expresso = base * 2.4 + 80;
  const consolidado = base * 1.4 + 30;
  return [
    {
      carrier: "Expresso Logística S.A.",
      eta: `${Math.max(2, Math.round(distFactor * 1.2))} dias úteis`,
      price: Math.round(expresso * 100) / 100,
      note: "Seguro de carga incluso",
    },
    {
      carrier: "Trans-Brasil Cargas",
      eta: `${Math.max(4, Math.round(distFactor * 3))} dias úteis`,
      price: Math.round(consolidado * 100) / 100,
      note: "Carga consolidada",
    },
    {
      carrier: "Retirada em Unidade (CD-01 Cajamar/SP)",
      eta: "Disponível em 24h",
      price: "FREE",
      note: "Sem custo logístico",
      highlight: true,
    },
  ];
}

function Index() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [active, setActive] = useState<Product | null>(null);
  const [headerCep, setHeaderCep] = useState("");
  const [heroCep, setHeroCep] = useState("");
  const [freightCep, setFreightCep] = useState("");
  const [freightResult, setFreightResult] = useState<{ cep: string; options: FreightOption[]; weight: number } | null>(null);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = category === "Todos" || p.category === category;
      const q = search.trim().toLowerCase();
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, search]);

  const cartTotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartWeight = cart.reduce((s, i) => s + i.product.weightKg * i.qty, 0);

  function addToCart(p: Product, qty?: number) {
    const add = qty ?? p.moq;
    setCart((c) => {
      const ex = c.find((i) => i.product.id === p.id);
      if (ex) return c.map((i) => (i.product.id === p.id ? { ...i, qty: i.qty + add } : i));
      return [...c, { product: p, qty: add }];
    });
  }
  function removeFromCart(id: string) {
    setCart((c) => c.filter((i) => i.product.id !== id));
  }
  function updateQty(id: string, qty: number) {
    setCart((c) => c.map((i) => (i.product.id === id ? { ...i, qty: Math.max(i.product.moq, qty) } : i)));
  }

  function runFreight(cep: string, weight?: number) {
    const w = weight ?? Math.max(cartWeight, 50);
    const opts = calcFreight(cep, w);
    setFreightResult({ cep, options: opts, weight: w });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-6">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <img src={logoMark} alt="com Promessa" width={36} height={36} className="size-9 object-contain" />
            <span className="font-semibold tracking-tight text-lg leading-none flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-normal">com</span>
              <span className="-mt-0.5">Promessa</span>
            </span>
          </a>

          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <span className="absolute inset-y-0 left-3 grid place-items-center text-muted-foreground">
                <SearchIcon />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Buscar por SKU ou insumo..."
                className="w-full bg-surface ring-1 ring-border rounded-md py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
          </div>

          <nav className="flex items-center gap-3 sm:gap-5 text-sm font-medium text-muted-foreground ml-auto">
            <div className="hidden sm:flex items-center gap-2 py-1 px-2.5 bg-surface rounded ring-1 ring-border">
              <div className="size-4 rounded-full bg-brand/15 grid place-items-center">
                <div className="size-1.5 bg-brand rounded-full" />
              </div>
              <input
                value={headerCep}
                onChange={(e) => setHeaderCep(e.target.value)}
                placeholder="CEP de entrega"
                className="bg-transparent text-foreground text-xs font-mono w-28 outline-none"
              />
            </div>
            <a href="#catalogo" className="hidden md:inline hover:text-brand">Catálogo</a>
            <Link to="/conta-b2b" className="hidden md:inline hover:text-brand">Conta B2B</Link>
            <Link to="/cadastro" className="hidden sm:inline hover:text-brand">Cadastre-se</Link>
            <button
              onClick={() => setShowCart(true)}
              className="relative flex items-center gap-2 py-2 pr-3 pl-2.5 bg-brand text-brand-foreground rounded ring-1 ring-brand hover:bg-brand/90 transition-colors"
            >
              <CartIcon />
              <span className="text-sm font-mono">{formatBRL(cartTotal)}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-foreground text-background text-[10px] font-mono rounded-full size-5 grid place-items-center">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-surface border-b border-border py-16 lg:py-20 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="col-span-12 lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-brand mb-5">
                <span className="size-1.5 bg-brand rounded-full" /> Marketplace B2B · Matéria-Prima Direto do Produtor
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-semibold leading-[1.05] tracking-tight text-balance mb-6">
                Conectamos <span className="text-brand">produtor informal</span> a quem precisa de matéria-prima.
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-pretty max-w-[54ch]">
                Sucateiros, produtores rurais e pequenas fábricas vendendo em grande quantidade — com <strong className="text-foreground font-medium">pagamento em conta escrow</strong>, frete simulado por CEP e <strong className="text-foreground font-medium">linha de crédito PicPay</strong> pra você comprar agora e pagar depois.
              </p>

              <div className="flex flex-wrap gap-2 mb-8 text-[11px] font-mono uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-brand/10 text-brand rounded-full ring-1 ring-brand/20">
                  <span className="size-1.5 bg-brand rounded-full" /> Escrow protegido
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface text-foreground rounded-full ring-1 ring-border">
                  <span className="size-1.5 bg-foreground rounded-full" /> Crédito via PicPay
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface text-foreground rounded-full ring-1 ring-border">
                  <span className="size-1.5 bg-foreground rounded-full" /> Frete por CEP
                </span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!heroCep) return;
                  runFreight(heroCep, Math.max(cartWeight, 50));
                  document.getElementById("frete")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-background ring-1 ring-border rounded-xl p-1 max-w-lg shadow-sm"
              >
                <div className="flex flex-col sm:flex-row gap-1">
                  <input
                    value={heroCep}
                    onChange={(e) => setHeroCep(e.target.value)}
                    type="text"
                    inputMode="numeric"
                    placeholder="Insira o CEP de destino"
                    className="flex-1 px-4 py-3 bg-transparent border-none focus:outline-none text-sm font-mono"
                  />
                  <button
                    type="submit"
                    className="bg-brand text-brand-foreground px-8 py-3 rounded-lg text-sm font-medium hover:bg-brand/90 transition-colors"
                  >
                    Simular Frete
                  </button>
                </div>
              </form>

              <div className="mt-10 flex flex-wrap gap-6 text-xs text-muted-foreground font-mono uppercase tracking-wider">
                <Stat label="Vendedores ativos" value="1.2k" />
                <Stat label="Negócios em escrow" value="R$ 38M" />
                <Stat label="Pré-aprov. PicPay" value="até R$ 250k" />
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5">
              <div className="relative">
                <img
                  src={heroImg}
                  width={1280}
                  height={960}
                  alt="Centro de distribuição industrial Vectra"
                  className="w-full aspect-[4/3] object-cover rounded-xl ring-1 ring-border"
                />
                <div className="absolute -bottom-4 -left-4 bg-background ring-1 ring-border rounded-lg p-3 shadow-lg flex items-center gap-3">
                  <div className="size-9 bg-brand/10 rounded grid place-items-center">
                    <ShieldIcon />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Pagamento</p>
                    <p className="text-sm font-semibold">Escrow + Crédito PicPay</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sellers */}
        <section id="vendedores" className="py-16 px-6 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2">Origem da Matéria-Prima</p>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Vendedores e Produtores na Plataforma</h2>
                <p className="text-sm text-muted-foreground mt-2 max-w-[60ch]">
                  Sucateiros, produtores rurais, cooperativas e pequenas fábricas — todos verificados, todos vendendo via conta escrow.
                </p>
              </div>
              <a href="#catalogo" className="text-xs font-mono uppercase tracking-widest text-brand hover:underline self-start md:self-auto">
                Ver catálogo completo →
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.values(SELLERS).map((s) => (
                <SellerCard key={s.id} seller={s} count={PRODUCTS.filter((p) => p.sellerId === s.id).length} />
              ))}
            </div>
          </div>
        </section>

        {/* Catalog */}
        <section id="catalogo" className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2">Marketplace · Catálogo Aberto</p>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Matéria-Prima de Vendedores Verificados</h2>
              </div>
              <div className="md:hidden">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar SKU ou produto..."
                  className="w-full bg-surface ring-1 ring-border rounded-md py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md ring-1 transition-colors ${
                      category === c
                        ? "bg-brand text-brand-foreground ring-brand"
                        : "bg-surface text-foreground ring-border hover:bg-surface-2"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onOpen={() => setActive(p)} onAdd={() => addToCart(p)} />
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full text-center py-16 text-muted-foreground text-sm">
                  Nenhum insumo encontrado para sua busca.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Freight section */}
        <section id="frete" className="py-16 px-6 bg-surface-2/40 border-y border-border">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2">Logística</p>
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 tracking-tight">Simulação de Frete Industrial</h2>
              <p className="text-muted-foreground mb-8 text-pretty max-w-[52ch]">
                Utilizamos uma malha logística especializada para o transporte de insumos pesados, granéis e cargas perigosas (IBC, tambores e paletizados).
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!freightCep) return;
                  runFreight(freightCep);
                }}
                className="bg-background ring-1 ring-border rounded-xl p-5 mb-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1.5 block">
                      CEP de Destino
                    </label>
                    <input
                      value={freightCep}
                      onChange={(e) => setFreightCep(e.target.value)}
                      placeholder="00000-000"
                      className="w-full bg-surface ring-1 ring-border rounded-md px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>
                  <div className="flex items-end">
                    <button className="bg-ink text-ink-foreground px-6 py-2.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
                      Calcular
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground mt-3">
                  Peso considerado: <span className="font-mono">{Math.max(cartWeight, 50).toLocaleString("pt-BR")} kg</span> · ajustado pelo carrinho atual ou volume mínimo.
                </p>
              </form>

              {freightResult ? (
                <div className="space-y-3">
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    Resultado para CEP <span className="text-foreground">{freightResult.cep}</span> · {freightResult.weight} kg
                  </p>
                  {freightResult.options.map((o, idx) => (
                    <FreightRow key={idx} opt={o} />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  Insira um CEP acima para visualizar as transportadoras parceiras e prazos.
                </div>
              )}
            </div>

            <div id="beneficios" className="bg-ink text-ink-foreground rounded-2xl p-8 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand">Pagamento Protegido</p>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded bg-brand/15 text-brand">Parceria PicPay</span>
              </div>
              <h3 className="text-2xl font-semibold mb-2">Escrow + Linha de Crédito</h3>
              <p className="text-xs text-ink-foreground/60 mb-6 max-w-[40ch]">
                O dinheiro fica guardado em uma conta escrow regulamentada — só vai pro vendedor depois que a mercadoria chega conferida. E se faltar capital de giro, o PicPay libera crédito direto no checkout.
              </p>

              <ol className="space-y-5 mb-6">
                <EscrowStep n="1" title="Comprador deposita no escrow" desc="Valor + frete travado em conta neutra Vectra/PicPay assim que o pedido é fechado." />
                <EscrowStep n="2" title="Vendedor envia a carga" desc="Só despacha depois de ver o depósito confirmado. Rastreio em tempo real." />
                <EscrowStep n="3" title="Comprador confere e libera" desc="48h pra inspecionar. Tudo certo → escrow paga o vendedor automaticamente." />
              </ol>

              <div className="bg-background/5 ring-1 ring-brand/30 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-brand">Linha de Crédito PicPay</p>
                  <span className="text-[10px] font-mono text-ink-foreground/50">2,89% a.m.</span>
                </div>
                <p className="text-sm leading-snug">
                  Pré-aprovação de <span className="font-mono font-semibold text-brand">até R$ 250.000</span> para compras de matéria-prima, com parcelamento em até 12x diretamente na fatura PicPay Empresas.
                </p>
              </div>

              <div className="mt-auto pt-2 grid grid-cols-2 gap-2">
                <button className="py-3 bg-brand text-brand-foreground rounded-lg text-xs font-medium hover:bg-brand/90 transition-colors">
                  Ativar conta escrow
                </button>
                <button className="py-3 bg-background/10 ring-1 ring-ink-foreground/20 text-ink-foreground rounded-lg text-xs font-medium hover:bg-background/15 transition-colors">
                  Simular crédito PicPay
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t border-border pt-14 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={logoMark} alt="com Promessa" width={28} height={28} className="size-7 object-contain" loading="lazy" />
                <span className="font-semibold tracking-tight">
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-normal">com </span>Promessa
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[32ch]">
                com Promessa Tecnologia Ltda.<br />
                CNPJ: 44.592.102/0001-90<br />
                IE: 120.443.551.114
              </p>
            </div>
            <div>
              <h4 className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] mb-4 text-muted-foreground">Institucional</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-brand">Sobre a Companhia</a></li>
                <li><a href="#" className="hover:text-brand">Política de Compliance</a></li>
                <li><a href="#" className="hover:text-brand">Trabalhe Conosco</a></li>
                <li><a href="#" className="hover:text-brand">Termos de Uso</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] mb-4 text-muted-foreground">Suporte</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:text-brand">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-brand">Segunda Via de NF</a></li>
                <li><a href="#" className="hover:text-brand">Rastreio de Carga</a></li>
                <li><a href="#" className="hover:text-brand">Canais de Atendimento</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-[10px] font-mono text-muted-foreground">© 2024 VECTRA INSUMOS · TODOS OS DIREITOS RESERVADOS</p>
            <p className="text-[10px] font-mono text-muted-foreground">SÃO PAULO · BRASIL · SISTEMA v4.1.0</p>
          </div>
        </div>
      </footer>

      {/* Product detail drawer */}
      {active && <ProductDrawer product={active} onClose={() => setActive(null)} onAdd={(q) => { addToCart(active, q); setActive(null); }} />}

      {/* Cart drawer */}
      {showCart && (
        <CartDrawer
          items={cart}
          onClose={() => setShowCart(false)}
          onRemove={removeFromCart}
          onQty={updateQty}
          total={cartTotal}
          weight={cartWeight}
        />
      )}
    </div>
  );
}

/* ---------- Subcomponents ---------- */

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-foreground text-2xl font-semibold font-mono normal-case tracking-tight">{value}</p>
      <p className="mt-0.5">{label}</p>
    </div>
  );
}

function ProductCard({ product, onOpen, onAdd }: { product: Product; onOpen: () => void; onAdd: () => void }) {
  const stockColor =
    product.stock === "Disponível"
      ? "bg-success/40 text-success-foreground"
      : product.stock === "Pouco estoque"
      ? "bg-amber-100 text-amber-800"
      : "bg-surface-2 text-muted-foreground";
  return (
    <div className="bg-card ring-1 ring-border rounded-lg flex flex-col group hover:ring-brand/40 transition-all">
      <button onClick={onOpen} className="p-2 text-left">
        <div className="w-full aspect-square bg-surface rounded-md overflow-hidden ring-1 ring-border">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={800}
            height={800}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      </button>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-2 gap-2">
          <span className="text-[10px] font-mono text-muted-foreground uppercase">{product.category} · {product.sku}</span>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${stockColor}`}>{product.stock}</span>
        </div>
        <button onClick={onOpen} className="text-left">
          <h3 className="text-sm font-medium text-foreground mb-2 line-clamp-2 hover:text-brand transition-colors">{product.name}</h3>
        </button>
        <SellerInline sellerId={product.sellerId} />
        <div className="mt-3">
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-muted-foreground">R$</span>
            <span className="text-xl font-semibold font-mono">{product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
            <span className="text-xs text-muted-foreground">/{product.unit}</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Lote mínimo: {product.moq} {product.unit} · pgto em escrow</p>
        </div>
      </div>
      <div className="p-4 border-t border-border bg-surface/40 rounded-b-lg">
        <button
          onClick={onAdd}
          className="w-full py-2 bg-ink text-ink-foreground text-xs font-medium rounded hover:opacity-90 transition-opacity"
        >
          Adicionar à Cotação
        </button>
      </div>
    </div>
  );
}

function FreightRow({ opt }: { opt: FreightOption }) {
  return (
    <div className={`bg-background p-4 rounded-lg ring-1 flex items-center justify-between ${opt.highlight ? "ring-brand border-l-4 border-brand" : "ring-border"}`}>
      <div>
        <p className="text-sm font-semibold">{opt.carrier}</p>
        <p className="text-xs text-muted-foreground">Previsão: {opt.eta}</p>
      </div>
      <div className="text-right">
        <p className={`text-sm font-bold font-mono ${opt.highlight ? "text-brand uppercase tracking-wider" : "text-foreground"}`}>
          {opt.price === "FREE" ? "Grátis" : formatBRL(opt.price)}
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5">{opt.note}</p>
      </div>
    </div>
  );
}

function Benefit({ title, desc }: { title: string; desc: string }) {
  return (
    <li className="flex gap-4">
      <div className="size-5 shrink-0 bg-brand rounded-full mt-1 grid place-items-center">
        <div className="size-1.5 bg-brand-foreground rounded-full" />
      </div>
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-ink-foreground/60 mt-1">{desc}</p>
      </div>
    </li>
  );
}

function ProductDrawer({ product, onClose, onAdd }: { product: Product; onClose: () => void; onAdd: (qty: number) => void }) {
  const [qty, setQty] = useState(product.moq);
  const [cep, setCep] = useState("");
  const [options, setOptions] = useState<FreightOption[] | null>(null);

  function calc() {
    if (!cep) return;
    setOptions(calcFreight(cep, product.weightKg * qty));
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl h-full bg-background shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Ficha do Produto · {product.sku}</span>
          <button onClick={onClose} className="size-8 grid place-items-center rounded hover:bg-surface" aria-label="Fechar">
            <CloseIcon />
          </button>
        </div>
        <div className="p-6">
          <div className="aspect-square w-full bg-surface rounded-xl overflow-hidden ring-1 ring-border mb-6">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" width={800} height={800} />
          </div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-1">{product.category}</p>
          <h2 className="text-2xl font-semibold mb-2 tracking-tight">{product.name}</h2>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-3xl font-semibold font-mono">{formatBRL(product.price)}</span>
            <span className="text-sm text-muted-foreground">/{product.unit}</span>
          </div>

          <dl className="grid grid-cols-2 gap-3 mb-6 text-xs">
            <Spec k="Pedido mínimo" v={`${product.moq} ${product.unit}`} />
            <Spec k="Peso unitário" v={`${product.weightKg} kg`} />
            <Spec k="Disponibilidade" v={product.stock} />
            <Spec k="SKU" v={product.sku} />
          </dl>

          <div className="bg-surface ring-1 ring-border rounded-lg p-4 mb-6">
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">Quantidade</p>
            <div className="flex items-center gap-3">
              <button onClick={() => setQty((q) => Math.max(product.moq, q - product.moq))} className="size-9 rounded-md bg-background ring-1 ring-border hover:bg-surface-2">−</button>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(Math.max(product.moq, parseInt(e.target.value || "0", 10)))}
                className="flex-1 bg-background ring-1 ring-border rounded-md py-2 text-center font-mono"
              />
              <button onClick={() => setQty((q) => q + product.moq)} className="size-9 rounded-md bg-background ring-1 ring-border hover:bg-surface-2">+</button>
              <span className="text-sm font-mono text-muted-foreground">{product.unit}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Subtotal: <span className="text-foreground font-mono">{formatBRL(qty * product.price)}</span>
            </p>
          </div>

          <div className="bg-surface ring-1 ring-border rounded-lg p-4 mb-6">
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">Simular Frete deste Item</p>
            <div className="flex gap-2">
              <input
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                placeholder="CEP de destino"
                className="flex-1 bg-background ring-1 ring-border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand"
              />
              <button onClick={calc} className="bg-brand text-brand-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-brand/90">
                Calcular
              </button>
            </div>
            {options && (
              <div className="space-y-2 mt-4">
                {options.map((o, i) => (
                  <div key={i} className="flex items-center justify-between text-xs border-t border-border pt-2 first:border-t-0 first:pt-0">
                    <div>
                      <p className="font-medium">{o.carrier}</p>
                      <p className="text-muted-foreground text-[11px]">{o.eta}</p>
                    </div>
                    <span className={`font-mono font-semibold ${o.highlight ? "text-brand" : ""}`}>
                      {o.price === "FREE" ? "Grátis" : formatBRL(o.price)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => onAdd(qty)}
            className="w-full py-3 bg-ink text-ink-foreground rounded-lg text-sm font-medium hover:opacity-90"
          >
            Adicionar à Cotação · {formatBRL(qty * product.price)}
          </button>
        </div>
      </div>
    </div>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-surface rounded-md px-3 py-2 ring-1 ring-border">
      <dt className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{k}</dt>
      <dd className="text-sm font-medium mt-0.5">{v}</dd>
    </div>
  );
}

function CartDrawer({
  items, onClose, onRemove, onQty, total, weight,
}: {
  items: CartItem[]; onClose: () => void; onRemove: (id: string) => void; onQty: (id: string, qty: number) => void; total: number; weight: number;
}) {
  const [cep, setCep] = useState("");
  const [opts, setOpts] = useState<FreightOption[] | null>(null);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg h-full bg-background shadow-2xl overflow-y-auto flex flex-col">
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Cotação Atual</p>
            <h3 className="text-lg font-semibold">Carrinho B2B</h3>
          </div>
          <button onClick={onClose} className="size-8 grid place-items-center rounded hover:bg-surface" aria-label="Fechar">
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 p-4 space-y-3">
          {items.length === 0 && (
            <div className="text-center py-20 text-sm text-muted-foreground">
              Sua cotação está vazia.<br /> Adicione insumos do catálogo.
            </div>
          )}
          {items.map((i) => (
            <div key={i.product.id} className="bg-surface ring-1 ring-border rounded-lg p-3 flex gap-3">
              <img src={i.product.image} alt="" className="size-16 rounded-md object-cover ring-1 ring-border" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-mono uppercase text-muted-foreground">{i.product.sku}</p>
                <p className="text-sm font-medium line-clamp-2">{i.product.name}</p>
                <div className="flex items-center justify-between mt-2 gap-2">
                  <div className="flex items-center gap-1">
                    <button onClick={() => onQty(i.product.id, i.qty - i.product.moq)} className="size-7 rounded bg-background ring-1 ring-border text-sm" aria-label="Diminuir">−</button>
                    <input
                      type="number"
                      min={i.product.moq}
                      step={1}
                      value={i.qty}
                      onChange={(e) => onQty(i.product.id, parseInt(e.target.value || "0", 10))}
                      onBlur={(e) => {
                        const v = parseInt(e.target.value || "0", 10);
                        if (!v || v < i.product.moq) onQty(i.product.id, i.product.moq);
                      }}
                      className="text-xs font-mono w-16 text-center bg-background ring-1 ring-border rounded h-7 px-1 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      aria-label="Quantidade"
                    />
                    <span className="text-[10px] font-mono text-muted-foreground">{i.product.unit}</span>
                    <button onClick={() => onQty(i.product.id, i.qty + i.product.moq)} className="size-7 rounded bg-background ring-1 ring-border text-sm" aria-label="Aumentar">+</button>
                  </div>
                  <span className="text-sm font-semibold font-mono">{formatBRL(i.qty * i.product.price)}</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 font-mono">mín. {i.product.moq} {i.product.unit}</p>
              </div>
              <button onClick={() => onRemove(i.product.id)} className="text-muted-foreground hover:text-destructive text-xs self-start" aria-label="Remover">
                ×
              </button>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-4 space-y-3 bg-surface/40">
            <div className="flex gap-2">
              <input
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                placeholder="CEP para frete do pedido"
                className="flex-1 bg-background ring-1 ring-border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand"
              />
              <button
                onClick={() => cep && setOpts(calcFreight(cep, Math.max(weight, 10)))}
                className="bg-brand text-brand-foreground px-4 py-2 rounded-md text-sm font-medium"
              >
                Simular
              </button>
            </div>
            {opts && (
              <div className="space-y-1.5">
                {opts.map((o, i) => (
                  <div key={i} className={`flex items-center justify-between text-xs px-3 py-2 rounded ring-1 ${o.highlight ? "ring-brand bg-brand/5" : "ring-border bg-background"}`}>
                    <div>
                      <p className="font-medium">{o.carrier}</p>
                      <p className="text-muted-foreground text-[11px]">{o.eta}</p>
                    </div>
                    <span className="font-mono font-semibold">{o.price === "FREE" ? "Grátis" : formatBRL(o.price)}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Peso total</span>
              <span className="font-mono">{weight.toLocaleString("pt-BR")} kg</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-muted-foreground">Subtotal mercadoria</span>
              <span className="text-2xl font-semibold font-mono">{formatBRL(total)}</span>
            </div>

            <div className="rounded-lg ring-1 ring-brand/30 bg-brand/5 p-3 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-mono uppercase tracking-widest text-brand">Forma de pagamento</p>
                <span className="text-[10px] font-mono text-muted-foreground">com Promessa × PicPay</span>
              </div>
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="radio" name="pay" defaultChecked className="mt-1 accent-[color:var(--brand)]" />
                <div>
                  <p className="text-xs font-medium">Conta escrow (Pix à vista)</p>
                  <p className="text-[10px] text-muted-foreground">Valor travado até confirmação da entrega. Taxa 1,2%.</p>
                </div>
              </label>
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="radio" name="pay" className="mt-1 accent-[color:var(--brand)]" />
                <div>
                  <p className="text-xs font-medium">Crédito PicPay Empresas · até 12x</p>
                  <p className="text-[10px] text-muted-foreground">Use seu limite pré-aprovado. {formatBRL(total / 12)}/mês · 2,89% a.m.</p>
                </div>
              </label>
            </div>

            <button className="w-full py-3 bg-brand text-brand-foreground rounded-lg text-sm font-medium hover:bg-brand/90">
              Travar pagamento no escrow
            </button>
            <p className="text-[10px] text-center text-muted-foreground">
              Vendedor só recebe após você confirmar o recebimento da carga.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Inline icons ---------- */
function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
  );
}
function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6h15l-1.5 9h-12z" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M6 6 4 3H2" />
    </svg>
  );
}
function TruckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand">
      <path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand">
      <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z" /><path d="m9 12 2 2 4-4" />
    </svg>
  );
}

/* ---------- Seller + Escrow components ---------- */

function SellerInline({ sellerId }: { sellerId: string }) {
  const s = SELLERS[sellerId];
  if (!s) return null;
  return (
    <a href="#vendedores" className="flex items-center gap-2 group/seller">
      <div className="size-7 rounded-full bg-brand/10 ring-1 ring-brand/20 text-brand text-[10px] font-mono font-semibold grid place-items-center shrink-0">
        {s.initials}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium truncate group-hover/seller:text-brand transition-colors">
          {s.name}
          {s.verified && <span className="ml-1 text-brand">✓</span>}
        </p>
        <p className="text-[10px] font-mono text-muted-foreground truncate">
          {s.type} · {s.city}/{s.uf} · ★ {s.rating.toFixed(1)}
        </p>
      </div>
    </a>
  );
}

function SellerCard({ seller, count }: { seller: Seller; count: number }) {
  return (
    <div className="bg-card ring-1 ring-border rounded-lg p-4 flex flex-col hover:ring-brand/40 transition-all">
      <div className="flex items-start gap-3">
        <div className="size-12 rounded-full bg-brand/10 ring-1 ring-brand/30 text-brand text-sm font-mono font-semibold grid place-items-center shrink-0">
          {seller.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-semibold truncate">{seller.name}</h3>
            {seller.verified && (
              <span className="text-[9px] font-mono uppercase tracking-wider bg-brand/15 text-brand px-1.5 py-0.5 rounded">verif.</span>
            )}
          </div>
          <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
            {seller.type} · {seller.city}/{seller.uf}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-border text-center">
        <Mini label="Rating" value={`★ ${seller.rating.toFixed(1)}`} />
        <Mini label="Vendas" value={`${seller.deals}`} />
        <Mini label="Lotes" value={`${count}`} />
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold font-mono text-foreground">{value}</p>
      <p className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}

function EscrowStep({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <li className="flex gap-4">
      <div className="size-7 shrink-0 rounded-full bg-brand text-brand-foreground font-mono text-xs font-semibold grid place-items-center">
        {n}
      </div>
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-ink-foreground/60 mt-0.5">{desc}</p>
      </div>
    </li>
  );
}

