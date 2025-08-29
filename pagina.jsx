import React, { useMemo, useState, useEffect } from "react";
import { ShoppingCart, Heart, User, Search, X, Minus, Plus, Trash2, ChevronDown, Star, Filter, Menu } from "lucide-react";

/**
 * E-commerce base (HTML + Tailwind + React) con carrito dinámico
 * - Diseño responsivo
 * - Menús de categorías
 * - Búsqueda (cliente)
 * - Wishlist (cliente)
 * - Carrito con drawer lateral
 * - Páginas simuladas: Home, Categoría, Producto (simple)
 * - Datos mock para productos
 *
 * Nota: Este esqueleto está listo para ampliarse con API / backend real.
 * Puedes integrar un router (p. ej., Next.js / React Router) si lo necesitas.
 */

// Utilidades ---------------------------------------------------------------
const classNames = (...arr) => arr.filter(Boolean).join(" ");

const formatCLP = (n) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);

// Datos simulados ----------------------------------------------------------
const CATEGORIES = [
  {
    key: "hombre",
    label: "Hombre",
    sub: ["Poleras", "Camisas", "Pantalones", "Chaquetas", "Zapatos", "Accesorios"],
  },
  {
    key: "mujer",
    label: "Mujer",
    sub: ["Vestidos", "Blusas", "Faldas", "Jeans", "Zapatos", "Accesorios"],
  },
  {
    key: "ninos",
    label: "Niños",
    sub: ["Ropa Infantil", "Calzado", "Accesorios"],
  },
];

const MOCK_PRODUCTS = [
  {
    id: "p1",
    name: "Polera básica unisex",
    category: "hombre",
    subcategory: "Poleras",
    price: 12990,
    rating: 4.5,
    colors: ["Negro", "Blanco", "Gris"],
    sizes: ["S", "M", "L", "XL"],
    img: "https://images.unsplash.com/photo-1520975940074-7b683c67b0f4?q=80&w=1200&auto=format&fit=crop",
    material: "Algodón 100%",
  },
  {
    id: "p2",
    name: "Vestido midi verano",
    category: "mujer",
    subcategory: "Vestidos",
    price: 24990,
    rating: 4.7,
    colors: ["Azul", "Negro"],
    sizes: ["XS", "S", "M", "L"],
    img: "https://images.unsplash.com/photo-1520975940074-5d36e1fe36e7?q=80&w=1200&auto=format&fit=crop",
    material: "Viscosa / Lino",
  },
  {
    id: "p3",
    name: "Jeans skinny",
    category: "mujer",
    subcategory: "Jeans",
    price: 29990,
    rating: 4.3,
    colors: ["Azul Oscuro"],
    sizes: ["S", "M", "L"],
    img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=1200&auto=format&fit=crop",
    material: "Algodón / Elastano",
  },
  {
    id: "p4",
    name: "Camisa oxford",
    category: "hombre",
    subcategory: "Camisas",
    price: 21990,
    rating: 4.2,
    colors: ["Celeste", "Blanco"],
    sizes: ["S", "M", "L", "XL"],
    img: "https://images.unsplash.com/photo-1548883354-94bcfe321c0f?q=80&w=1200&auto=format&fit=crop",
    material: "Algodón peinado",
  },
  {
    id: "p5",
    name: "Chaqueta liviana",
    category: "hombre",
    subcategory: "Chaquetas",
    price: 39990,
    rating: 4.6,
    colors: ["Verde", "Negro"],
    sizes: ["M", "L", "XL"],
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    material: "Poliéster reciclado",
  },
  {
    id: "p6",
    name: "Zapatillas urbanas",
    category: "ninos",
    subcategory: "Calzado",
    price: 19990,
    rating: 4.4,
    colors: ["Blanco", "Rojo"],
    sizes: ["28", "30", "32", "34"],
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop",
    material: "Cuero sintético",
  },
];

// Componentes UI -----------------------------------------------------------
function Header({ onToggleCart, cartCount, onSearch, query, onToggleMobileMenu }) {
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
        <button className="md:hidden p-2 rounded-xl border" onClick={onToggleMobileMenu} aria-label="Abrir menú">
          <Menu className="h-5 w-5" />
        </button>
        <a href="#" className="text-xl font-extrabold tracking-tight">ModaNova</a>

        {/* Navegación desktop */}
        <nav className="ml-6 hidden items-center gap-4 md:flex">
          {CATEGORIES.map((c) => (
            <div
              key={c.key}
              className="relative"
              onMouseEnter={() => setOpenCategory(c.key)}
              onMouseLeave={() => setOpenCategory(null)}
            >
              <button className="flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium hover:bg-gray-100">
                {c.label}
                <ChevronDown className="h-4 w-4" />
              </button>
              {openCategory === c.key && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl border bg-white p-2 shadow-xl">
                  {c.sub.map((s) => (
                    <a
                      key={s}
                      href={`#cat-${c.key}-${s}`}
                      className="block rounded-xl px-3 py-2 text-sm hover:bg-gray-50"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Buscador */}
        <div className="ml-auto hidden flex-1 items-center md:flex">
          <div className="relative ml-auto w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full rounded-2xl border pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* Acciones */}
        <div className="ml-2 flex items-center gap-2">
          <a href="#login" className="hidden rounded-xl px-3 py-2 text-sm hover:bg-gray-100 md:block">
            <div className="flex items-center gap-2"><User className="h-4 w-4" /> Ingresar</div>
          </a>
          <a href="#wishlist" className="hidden rounded-xl p-2 hover:bg-gray-100 md:block" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
          </a>
          <button onClick={onToggleCart} className="relative rounded-xl p-2 hover:bg-gray-100" aria-label="Carrito">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Buscador móvil */}
      <div className="px-4 pb-3 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Buscar productos..."
            className="w-full rounded-2xl border pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative mx-auto mt-6 max-w-7xl overflow-hidden rounded-3xl bg-black text-white">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="p-10 md:p-16">
          <p className="mb-3 text-xs uppercase tracking-widest text-white/80">Nueva temporada</p>
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-5xl">
            Estilo que habla por ti.
          </h1>
          <p className="mb-8 text-white/80">
            Descubre prendas versátiles y cómodas para todos los días. Envíos rápidos y cambios fáciles.
          </p>
          <a href="#destacados" className="inline-block rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90">
            Comprar ahora
          </a>
        </div>
        <div className="relative h-72 md:h-full">
          <img
            alt="Hero"
            src="https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1600&auto=format&fit=crop"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Rating({ value }) {
  const stars = Math.round(value);
  return (
    <div className="flex items-center gap-1" aria-label={`Calificación ${value}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={classNames("h-4 w-4", i < stars ? "fill-yellow-400" : "fill-gray-200", "stroke-none")} />
      ))}
      <span className="text-xs text-gray-500">{value.toFixed(1)}</span>
    </div>
  );
}

function ProductCard({ product, onAdd, onToggleWishlist, wished }) {
  return (
    <div className="group rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-2xl">
        <img src={product.img} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <button
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow hover:bg-white"
          title={wished ? "Quitar de favoritos" : "Añadir a favoritos"}
          onClick={() => onToggleWishlist(product)}
        >
          <Heart className={classNames("h-4 w-4", wished ? "fill-black" : "fill-transparent")} />
        </button>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="line-clamp-1 font-medium">{product.name}</h3>
        <Rating value={product.rating} />
        <p className="text-sm text-gray-500">{product.material}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">{formatCLP(product.price)}</span>
          <button
            onClick={() => onAdd(product)}
            className="rounded-xl border px-3 py-2 text-xs font-semibold hover:bg-gray-50"
          >
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

function Filters({ filters, setFilters, total }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  return (
    <div className="sticky top-[4.5rem] space-y-4 rounded-2xl border bg-white p-4">
      <div className="flex items-center gap-2"><Filter className="h-4 w-4" /><h4 className="font-semibold">Filtros</h4></div>
      <div>
        <label className="text-xs text-gray-500">Talla</label>
        <select className="mt-1 w-full rounded-xl border p-2 text-sm" value={filters.size || ""} onChange={(e) => update("size", e.target.value || null)}>
          <option value="">Todas</option>
          {["XS", "S", "M", "L", "XL", "28", "30", "32", "34"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs text-gray-500">Color</label>
        <select className="mt-1 w-full rounded-xl border p-2 text-sm" value={filters.color || ""} onChange={(e) => update("color", e.target.value || null)}>
          <option value="">Todos</option>
          {["Negro", "Blanco", "Gris", "Azul", "Azul Oscuro", "Rojo", "Celeste", "Verde"].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs text-gray-500">Ordenar por</label>
        <select className="mt-1 w-full rounded-xl border p-2 text-sm" value={filters.sort || ""} onChange={(e) => update("sort", e.target.value || null)}>
          <option value="">Relevancia</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
          <option value="rating-desc">Mejor calificados</option>
          <option value="name-asc">Nombre A-Z</option>
        </select>
      </div>
      <p className="text-xs text-gray-500">{total} productos</p>
      <button onClick={() => setFilters({})} className="w-full rounded-xl border px-3 py-2 text-sm hover:bg-gray-50">Limpiar filtros</button>
    </div>
  );
}

function CartDrawer({ open, onClose, items, onInc, onDec, onRemove }) {
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <div className={classNames("fixed inset-0 z-50", open ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!open}
      aria-label="Carrito de compras"
    >
      {/* Backdrop */}
      <div
        className={classNames(
          "absolute inset-0 bg-black/40 transition-opacity",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />
      {/* Panel */}
      <aside className={classNames(
        "absolute right-0 top-0 h-full w-full max-w-md transform bg-white shadow-2xl transition-transform",
        open ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex items-center justify-between border-b p-4">
          <h3 className="text-lg font-semibold">Tu carrito</h3>
          <button className="rounded-xl p-2 hover:bg-gray-100" onClick={onClose} aria-label="Cerrar carrito">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex h-[calc(100%-140px)] flex-col overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-sm text-gray-500">Tu carrito está vacío.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((it) => (
                <li key={`${it.id}-${it.size || ''}-${it.color || ''}`} className="flex gap-3">
                  <img src={it.img} alt={it.name} className="h-20 w-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="line-clamp-1 text-sm font-medium">{it.name}</h4>
                    <p className="text-xs text-gray-500">{it.color || "—"} · {it.size || "—"}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button className="rounded-lg border p-1" onClick={() => onDec(it)} aria-label="Disminuir cantidad"><Minus className="h-4 w-4" /></button>
                      <span className="min-w-[1.5rem] text-center text-sm">{it.qty}</span>
                      <button className="rounded-lg border p-1" onClick={() => onInc(it)} aria-label="Aumentar cantidad"><Plus className="h-4 w-4" /></button>
                      <button className="ml-auto inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs hover:bg-gray-50" onClick={() => onRemove(it)}>
                        <Trash2 className="h-4 w-4" /> Quitar
                      </button>
                    </div>
                  </div>
                  <div className="text-sm font-semibold">{formatCLP(it.price * it.qty)}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t p-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span>Subtotal</span>
            <span className="font-semibold">{formatCLP(subtotal)}</span>
          </div>
          <div className="flex gap-2">
            <input className="flex-1 rounded-xl border px-3 py-2 text-sm" placeholder="Cupón de descuento" />
            <button className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50">Aplicar</button>
          </div>
          <button className="mt-3 w-full rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white hover:opacity-90">
            Finalizar compra
          </button>
        </div>
      </aside>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t bg-gray-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-4 md:px-6">
        <div>
          <h4 className="mb-2 text-lg font-bold">ModaNova</h4>
          <p className="text-sm text-gray-600">Moda para todos los días. Calidad, precio y estilo.</p>
        </div>
        <div>
          <h5 className="mb-2 text-sm font-semibold">Información</h5>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#about" className="hover:underline">Sobre nosotros</a></li>
            <li><a href="#envios" className="hover:underline">Política de envíos</a></li>
            <li><a href="#devoluciones" className="hover:underline">Política de devoluciones</a></li>
            <li><a href="#contacto" className="hover:underline">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h5 className="mb-2 text-sm font-semibold">Síguenos</h5>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:underline">Instagram</a></li>
            <li><a href="#" className="hover:underline">Facebook</a></li>
            <li><a href="#" className="hover:underline">TikTok</a></li>
          </ul>
        </div>
        <div>
          <h5 className="mb-2 text-sm font-semibold">Newsletter</h5>
          <div className="flex gap-2">
            <input className="w-full rounded-xl border px-3 py-2 text-sm" placeholder="Tu correo" />
            <button className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50">Suscribirme</button>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} ModaNova. Todos los derechos reservados.</div>
    </footer>
  );
}

// Página Home -------------------------------------------------------------
function HomeSection({ products, onAdd, onToggleWishlist, wishlist }) {
  return (
    <section className="mx-auto mt-10 max-w-7xl px-4 md:px-6" id="destacados">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">Destacados</h2>
        <a href="#categoria" className="text-sm underline">Ver todo</a>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, 8).map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={onAdd}
            onToggleWishlist={onToggleWishlist}
            wished={wishlist.some((w) => w.id === p.id)}
          />
        ))}
      </div>

      {/* Categorías rápidas */}
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {CATEGORIES.map((c) => (
          <a key={c.key} href={`#categoria-${c.key}`} className="group relative overflow-hidden rounded-3xl border">
            <img
              src={{
                hombre: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400&auto=format&fit=crop",
                mujer: "https://images.unsplash.com/photo-1541119638723-c51cbe2262aa?q=80&w=1400&auto=format&fit=crop",
                ninos: "https://images.unsplash.com/photo-1541516160077-3ab8efd3de0e?q=80&w=1400&auto=format&fit=crop",
              }[c.key]}
              className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
              alt={c.label}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold shadow">{c.label}</div>
          </a>
        ))}
      </div>
    </section>
  );
}

// Página Categoría --------------------------------------------------------
function CategorySection({ products, onAdd, onToggleWishlist, wishlist, activeCategory, setActiveCategory, query, filters, setFilters }) {
  const filtered = useMemo(() => {
    let list = products.filter((p) => !activeCategory || p.category === activeCategory);
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (filters.size) list = list.filter((p) => p.sizes.includes(filters.size));
    if (filters.color) list = list.filter((p) => p.colors.includes(filters.color));

    if (filters.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (filters.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (filters.sort === "rating-desc") list = [...list].sort((a, b) => b.rating - a.rating);
    if (filters.sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, activeCategory, query, filters]);

  return (
    <section className="mx-auto mt-16 max-w-7xl px-4 md:px-6" id="categoria">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl font-bold">Categoría</h2>
          <div className="hidden items-center gap-2 rounded-full border p-1 md:flex">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setActiveCategory(c.key === activeCategory ? null : c.key)}
                className={classNames(
                  "rounded-full px-3 py-1 text-sm",
                  c.key === activeCategory ? "bg-black text-white" : "hover:bg-gray-100"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <div className="md:hidden">
          <select
            className="rounded-xl border p-2 text-sm"
            value={activeCategory || ""}
            onChange={(e) => setActiveCategory(e.target.value || null)}
          >
            <option value="">Todas</option>
            {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-[240px,1fr]">
        <Filters filters={filters} setFilters={setFilters} total={filtered.length} />
        <div>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border p-10 text-center text-sm text-gray-600">
              No encontramos resultados. Ajusta los filtros o la búsqueda.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAdd={onAdd}
                  onToggleWishlist={onToggleWishlist}
                  wished={wishlist.some((w) => w.id === p.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Página Producto (simple demo) ------------------------------------------
function ProductSection({ product, onAdd }) {
  const [size, setSize] = useState(product?.sizes?.[0] || null);
  const [color, setColor] = useState(product?.colors?.[0] || null);
  if (!product) return null;

  return (
    <section className="mx-auto mt-16 max-w-7xl px-4 md:px-6" id="producto">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border">
          <img src={product.img} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <h2 className="mb-2 text-2xl font-bold">{product.name}</h2>
          <Rating value={product.rating} />
          <p className="mt-2 text-sm text-gray-600">{product.material}</p>
          <div className="mt-4 text-2xl font-extrabold">{formatCLP(product.price)}</div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500">Talla</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={classNames("rounded-xl border px-3 py-2 text-sm", size === s ? "bg-black text-white" : "hover:bg-gray-50")}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500">Color</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={classNames("rounded-xl border px-3 py-2 text-sm", color === c ? "bg-black text-white" : "hover:bg-gray-50")}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            <button
              onClick={() => onAdd({ ...product, size, color })}
              className="flex-1 rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Añadir al carrito
            </button>
            <button className="rounded-2xl border px-4 py-3 text-sm hover:bg-gray-50">Añadir a favoritos</button>
          </div>

          <div className="mt-8">
            <h4 className="mb-2 font-semibold">Descripción</h4>
            <p className="text-sm text-gray-600">
              Prenda versátil, confeccionada con materiales de calidad para ofrecer comodidad y estilo durante todo el día.
            </p>
          </div>

          <div className="mt-6">
            <h4 className="mb-2 font-semibold">Productos relacionados</h4>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {MOCK_PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3).map((p) => (
                <div key={p.id} className="rounded-2xl border p-2">
                  <img src={p.img} alt={p.name} className="aspect-[4/5] w-full rounded-xl object-cover" />
                  <p className="mt-2 line-clamp-1 text-sm">{p.name}</p>
                  <p className="text-xs text-gray-500">{formatCLP(p.price)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// App principal -----------------------------------------------------------
export default function EcommerceApp() {
  const [products] = useState(MOCK_PRODUCTS);
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [filters, setFilters] = useState({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Añadir al carrito
  const addToCart = (product) => {
    setCartItems((prev) => {
      // Identificador por producto + variantes básicas
      const key = (p) => `${p.id}-${p.size || ""}-${p.color || ""}`;
      const idx = prev.findIndex((it) => key(it) === key(product));
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const incQty = (item) => setCartItems((prev) => prev.map((it) => (it === item || (it.id === item.id && it.size === item.size && it.color === item.color)) ? { ...it, qty: it.qty + 1 } : it));
  const decQty = (item) => setCartItems((prev) => prev.map((it) => (it === item || (it.id === item.id && it.size === item.size && it.color === item.color)) ? { ...it, qty: Math.max(1, it.qty - 1) } : it));
  const removeItem = (item) => setCartItems((prev) => prev.filter((it) => !(it.id === item.id && it.size === item.size && it.color === item.color)));

  // Wishlist toggle
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.id === product.id);
      return exists ? prev.filter((w) => w.id !== product.id) : [...prev, product];
    });
  };

  // Producto destacado (para la página de producto de ejemplo)
  const featuredProduct = products[0];

  // Cerrar drawer con ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header
        onToggleCart={() => setCartOpen((v) => !v)}
        cartCount={cartItems.reduce((s, it) => s + it.qty, 0)}
        onSearch={setQuery}
        query={query}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      {/* Menú móvil simple */}
      {mobileMenuOpen && (
        <div className="border-b bg-white md:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-3">
            {CATEGORIES.map((c) => (
              <details key={c.key} className="rounded-2xl border">
                <summary className="cursor-pointer list-none px-3 py-2 text-sm font-medium">{c.label}</summary>
                <div className="space-y-1 p-2">
                  {c.sub.map((s) => (
                    <a key={s} href={`#cat-${c.key}-${s}`} className="block rounded-xl px-3 py-2 text-sm hover:bg-gray-50">{s}</a>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      <main>
        <Hero />
        <HomeSection products={products} onAdd={addToCart} onToggleWishlist={toggleWishlist} wishlist={wishlist} />
        <CategorySection
          products={products}
          onAdd={addToCart}
          onToggleWishlist={toggleWishlist}
          wishlist={wishlist}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          query={query}
          filters={filters}
          setFilters={setFilters}
        />
        <ProductSection product={featuredProduct} onAdd={addToCart} />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onInc={incQty}
        onDec={decQty}
        onRemove={removeItem}
      />
    </div>
  );
}
