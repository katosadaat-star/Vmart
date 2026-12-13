"use client";

import { useEffect, useMemo, useState } from "react";

const categories = [
  { name: "All Products", icon: "🛍️", color: "bg-purple-100" },
  { name: "Electronics", icon: "🎧", color: "bg-blue-100" },
  { name: "Fashion", icon: "👟", color: "bg-pink-100" },
  { name: "Home & Living", icon: "🏡", color: "bg-amber-100" },
  { name: "Beauty", icon: "💄", color: "bg-rose-100" },
  { name: "Accessories", icon: "⌚", color: "bg-green-100" },
];

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 85000,
    oldPrice: 110000,
    icon: "🎧",
    color: "from-blue-100 to-indigo-200",
    tag: "BEST SELLER",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 120000,
    oldPrice: 150000,
    icon: "⌚",
    color: "from-orange-100 to-amber-200",
    tag: "POPULAR",
  },
  {
    id: 3,
    name: "Casual Sneakers",
    category: "Fashion",
    price: 95000,
    oldPrice: 125000,
    icon: "👟",
    color: "from-green-100 to-emerald-200",
    tag: "HOT DEAL",
  },
  {
    id: 4,
    name: "Everyday Backpack",
    category: "Accessories",
    price: 65000,
    oldPrice: 85000,
    icon: "🎒",
    color: "from-purple-100 to-fuchsia-200",
    tag: "GREAT VALUE",
  },
  {
    id: 5,
    name: "Beauty Essentials",
    category: "Beauty",
    price: 45000,
    oldPrice: 60000,
    icon: "💄",
    color: "from-pink-100 to-rose-200",
    tag: "TRENDING",
  },
  {
    id: 6,
    name: "Home Decor Set",
    category: "Home & Living",
    price: 75000,
    oldPrice: 95000,
    icon: "🏡",
    color: "from-yellow-100 to-orange-200",
    tag: "NEW",
  },
];

const money = (amount: number) =>
  `UGX ${amount.toLocaleString("en-UG")}`;

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [addedProduct, setAddedProduct] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  function addToCart(productName: string) {
    setCartCount((count) => count + 1);
    setAddedProduct(productName);
    window.setTimeout(() => setAddedProduct(""), 2200);
  }

  return (
    <main className="min-h-screen bg-[#fffaf5] text-slate-800">
      {/* Top announcement */}
      <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-4 py-2 text-center text-sm font-semibold text-white">
        🎉 Welcome to VMART! Amazing deals are waiting for you.
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-orange-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <a href="#" className="text-3xl font-black tracking-tight text-orange-600">
            VMART<span className="text-pink-500">.</span>
          </a>

          <div className="order-3 flex w-full items-center rounded-full border border-orange-200 bg-orange-50 px-4 py-3 md:order-2 md:w-[42%]">
            <span className="mr-3 text-xl">🔍</span>
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              placeholder="Search for products..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="order-2 flex items-center gap-3 md:order-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs text-slate-500">Welcome shopper</p>
              <p className="text-sm font-bold">Shop with ease</p>
            </div>
            <button
              onClick={() =>
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="relative rounded-full bg-orange-100 px-5 py-3 font-bold text-orange-700 transition hover:bg-orange-200"
            >
              🛒 Cart
              <span className="ml-2 rounded-full bg-orange-600 px-2 py-1 text-xs text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-orange-50 md:block">
          <div className="mx-auto flex max-w-7xl items-center gap-8 px-5 py-3 text-sm font-semibold text-slate-600">
            <a href="#categories" className="hover:text-orange-600">Categories</a>
            <a href="#products" className="hover:text-orange-600">Shop Products</a>
            <a href="#deals" className="hover:text-orange-600">Special Deals</a>
            <a href="#why-vmart" className="hover:text-orange-600">Why VMART?</a>
            <span className="ml-auto text-orange-600">Your happiness, our priority ❤️</span>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:py-20">
          <div className="relative z-10">
            <span className="inline-block rounded-full bg-white px-5 py-2 text-sm font-bold text-orange-600 shadow-sm">
              ✨ YOUR FAVOURITE ONLINE MARKETPLACE
            </span>
            <h1 className="mt-6 max-w-xl text-5xl font-black leading-tight tracking-tight text-slate-900 md:text-6xl">
              Everything you love,
              <span className="block text-orange-600">all in one place.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
              Discover amazing products, enjoy exciting offers and shop your
              favourite items conveniently with VMART.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-full bg-orange-600 px-8 py-4 font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:bg-orange-700"
              >
                Shop Now →
              </a>
              <a
                href="#categories"
                className="rounded-full border-2 border-white bg-white/70 px-8 py-4 font-bold text-slate-700 transition hover:bg-white"
              >
                Explore Categories
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-6 text-sm font-semibold text-slate-600">
              <span>🚚 Convenient shopping</span>
              <span>💬 Easy WhatsApp ordering</span>
            </div>
          </div>

          <div className="relative flex min-h-[300px] items-center justify-center md:min-h-[420px]">
            <div className="absolute h-72 w-72 rounded-full bg-white/60 blur-2xl md:h-96 md:w-96" />
            <div className="relative grid w-full max-w-md grid-cols-2 gap-4">
              <div className="flex aspect-square rotate-[-5deg] flex-col items-center justify-center rounded-[2rem] bg-white text-7xl shadow-xl transition hover:rotate-0">
                🎧
                <span className="mt-3 text-sm font-bold text-slate-600">Electronics</span>
              </div>
              <div className="mt-8 flex aspect-square rotate-[5deg] flex-col items-center justify-center rounded-[2rem] bg-orange-200 text-7xl shadow-xl transition hover:rotate-0">
                👟
                <span className="mt-3 text-sm font-bold text-slate-700">Fashion</span>
              </div>
              <div className="flex aspect-square rotate-[4deg] flex-col items-center justify-center rounded-[2rem] bg-pink-200 text-7xl shadow-xl transition hover:rotate-0">
                💄
                <span className="mt-3 text-sm font-bold text-slate-700">Beauty</span>
              </div>
              <div className="mt-[-2rem] flex aspect-square rotate-[-4deg] flex-col items-center justify-center rounded-[2rem] bg-purple-200 text-7xl shadow-xl transition hover:rotate-0">
                🎒
                <span className="mt-3 text-sm font-bold text-slate-700">Accessories</span>
              </div>
            </div>
            <div className="absolute right-0 top-2 rounded-2xl bg-white px-5 py-3 font-black text-orange-600 shadow-lg">
              SHOP • SAVE • SMILE!
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-orange-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["🚚", "Convenient Shopping", "Shop from wherever you are"],
            ["💬", "WhatsApp Ordering", "Easy order communication"],
            ["💝", "Amazing Deals", "Discover great value"],
            ["🛍️", "Great Variety", "Find more of what you love"],
          ].map(([icon, title, description]) => (
            <div key={title} className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                {icon}
              </div>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="text-sm text-slate-500">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 text-center">
          <p className="font-bold uppercase tracking-[0.2em] text-orange-600">Explore VMART</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-3 text-slate-500">Find exactly what you are looking for.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className={`${category.color} rounded-3xl border-2 p-5 text-center transition hover:-translate-y-2 hover:shadow-lg ${
                selectedCategory === category.name
                  ? "border-orange-500 shadow-md"
                  : "border-transparent"
              }`}
            >
              <span className="text-4xl">{category.icon}</span>
              <p className="mt-3 text-sm font-bold text-slate-700">{category.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-bold uppercase tracking-[0.2em] text-orange-600">Handpicked for you</p>
              <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">
                Featured Products
              </h2>
              <p className="mt-2 text-slate-500">Discover products worth smiling about.</p>
            </div>
            <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-bold text-orange-700">
              {filteredProducts.length} Products
            </span>
          </div>

          <div className="mb-7 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                  selectedCategory === category.name
                    ? "bg-orange-600 text-white"
                    : "bg-orange-50 text-slate-600 hover:bg-orange-100"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-orange-50 py-16 text-center">
              <p className="text-5xl">🔎</p>
              <h3 className="mt-4 text-xl font-bold">No products found</h3>
              <p className="mt-2 text-slate-500">Try another search or category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All Products");
                }}
                className="mt-5 rounded-full bg-orange-600 px-6 py-3 font-bold text-white"
              >
                Show all products
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className={`relative flex h-56 items-center justify-center bg-gradient-to-br ${product.color}`}>
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-black tracking-wider text-orange-600 shadow-sm">
                      {product.tag}
                    </span>
                    <span className="text-8xl transition duration-300 group-hover:scale-110">
                      {product.icon}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {product.category}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-slate-800">{product.name}</h3>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-lg font-black text-orange-600">
                        {money(product.price)}
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        {money(product.oldPrice)}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product.name)}
                      className="mt-5 w-full rounded-full bg-slate-900 py-3 font-bold text-white transition hover:bg-orange-600"
                    >
                      + Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Deals banner */}
      <section id="deals" className="mx-auto max-w-7xl px-5 py-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-7 py-12 text-white md:px-14 md:py-16">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold">
              🎁 SPECIAL SHOPPING EXPERIENCE
            </span>
            <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
              Great finds. Great prices. Great smiles.
            </h2>
            <p className="mt-4 max-w-lg text-white/90">
              Explore our growing collection and discover something special today.
            </p>
            <a
              href="#products"
              className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-black text-orange-600 shadow-lg transition hover:-translate-y-1"
            >
              Explore Products →
            </a>
          </div>
          <div className="absolute -right-10 -top-16 text-[16rem] opacity-20">🛍️</div>
        </div>
      </section>

      {/* Why VMART */}
      <section id="why-vmart" className="bg-orange-50 py-16">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <p className="font-bold uppercase tracking-[0.2em] text-orange-600">The VMART difference</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900 md:text-4xl">
            Shopping made simple
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            VMART brings different product categories together in one convenient
            place. Browse, choose your favourites and get in touch to place your order.
          </p>
          <div className="mt-10 grid gap-5 text-left md:grid-cols-3">
            {[
              ["01", "Discover", "Browse a growing selection of products and categories."],
              ["02", "Choose", "Find your favourite products and add them to your cart."],
              ["03", "Order", "Get in touch through WhatsApp to confirm your order."],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-3xl bg-white p-7 shadow-sm">
                <span className="text-4xl font-black text-orange-200">{number}</span>
                <h3 className="mt-4 text-xl font-black">{title}</h3>
                <p className="mt-2 leading-7 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <a href="#" className="text-3xl font-black text-orange-400">
              VMART<span className="text-pink-400">.</span>
            </a>
            <p className="mt-4 max-w-sm leading-7 text-slate-400">
              Your convenient online marketplace. Discover, shop and enjoy
              products you love.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Quick Links</h3>
            <div className="mt-4 flex flex-col gap-3 text-slate-400">
              <a href="#categories" className="hover:text-orange-400">Categories</a>
              <a href="#products" className="hover:text-orange-400">Products</a>
              <a href="#deals" className="hover:text-orange-400">Special Deals</a>
              <a href="#why-vmart" className="hover:text-orange-400">About VMART</a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">Shopping with VMART</h3>
            <p className="mt-4 leading-7 text-slate-400">
              Browse our products and contact us to confirm availability and
              delivery details when placing an order.
            </p>
            <p className="mt-4 font-bold text-orange-400">Shop • Save • Smile!</p>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-5 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} VMART. All rights reserved.
        </div>
      </footer>

      {/* Added to cart notification */}
      {addedProduct && (
        <div className="fixed bottom-6 right-6 z-50 max-w-[calc(100%-3rem)] rounded-2xl bg-slate-900 px-6 py-4 text-white shadow-2xl">
          <p className="font-bold">✓ Added to cart!</p>
          <p className="mt-1 text-sm text-slate-300">{addedProduct}</p>
        </div>
      )}
    </main>
  );
}

