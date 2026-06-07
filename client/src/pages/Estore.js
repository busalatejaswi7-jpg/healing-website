import React from "react";

const productImagePath = (fileName) => `/images/products/${fileName}`;

const products = [
  {
    id: "raw-rose-quartz-crystals",
    name: "Raw Rose Quartz Crystals",
    price: "$32 USD",
    category: "Raw Crystals",
    image: productImagePath("raw-rose-quartz.svg"),
  },
  {
    id: "raw-clear-quartz-crystals",
    name: "Raw Clear Quartz Crystals",
    price: "$30 USD",
    category: "Raw Crystals",
    image: productImagePath("raw-clear-quartz.svg"),
  },
  {
    id: "raw-amethyst-crystals",
    name: "Raw Amethyst Crystals",
    price: "$34 USD",
    category: "Raw Crystals",
    image: productImagePath("raw-amethyst.svg"),
  },
  {
    id: "1-mukhi-rudraaksh",
    name: "1 Mukhi Rudraaksh",
    price: "$68 USD",
    category: "Rudraaksh",
    image: productImagePath("rudraksha-1-mukhi.svg"),
  },
  {
    id: "2-mukhi-rudraaksh",
    name: "2 Mukhi Rudraaksh",
    price: "$64 USD",
    category: "Rudraaksh",
    image: productImagePath("rudraksha-2-mukhi.svg"),
  },
  {
    id: "4-mukhi-rudraaksh",
    name: "4 Mukhi Rudraaksh",
    price: "$56 USD",
    category: "Rudraaksh",
    image: productImagePath("rudraksha-4-mukhi.svg"),
  },
  {
    id: "5-mukhi-rudraaksh",
    name: "5 Mukhi Rudraaksh",
    price: "$48 USD",
    category: "Rudraaksh",
    image: productImagePath("rudraksha-5-mukhi.svg"),
  },
  {
    id: "6-mukhi-rudraaksh",
    name: "6 Mukhi Rudraaksh",
    price: "$60 USD",
    category: "Rudraaksh",
    image: productImagePath("rudraksha-6-mukhi.svg"),
  },
  {
    id: "7-mukhi-rudraaksh",
    name: "7 Mukhi Rudraaksh",
    price: "$62 USD",
    category: "Rudraaksh",
    image: productImagePath("rudraksha-7-mukhi.svg"),
  },
  {
    id: "rudraaksh-crystal-bracelet",
    name: "Rudraaksh + Crystal Bracelet",
    price: "$40 USD",
    category: "Bracelets & Malas",
    image: productImagePath("rudraksha-crystal-bracelet.svg"),
  },
  {
    id: "rudraaksh-crystal-mala",
    name: "Rudraaksh + Crystal Mala",
    price: "$54 USD",
    category: "Bracelets & Malas",
    image: productImagePath("rudraksha-crystal-mala.svg"),
  },
  {
    id: "rudraaksh-mala",
    name: "Rudraaksh Mala",
    price: "$44 USD",
    category: "Bracelets & Malas",
    image: productImagePath("rudraksha-mala.svg"),
  },
  {
    id: "7-chakra-crystal-set",
    name: "7 Chakra Crystal Set",
    price: "$38 USD",
    category: "Chakra Tools",
    image: productImagePath("7-chakra-crystal-set.svg"),
  },
  {
    id: "7-chakra-crystal-tree",
    name: "7 Chakra Crystal Tree",
    price: "$52 USD",
    category: "Spiritual Trees",
    image: productImagePath("7-chakra-crystal-tree.svg"),
  },
  {
    id: "gomti-chakra-tree",
    name: "Gomti Chakra Tree",
    price: "$46 USD",
    category: "Spiritual Trees",
    image: productImagePath("gomti-chakra-tree.svg"),
  },
  {
    id: "rudraaksh-gomti-chakra-tree",
    name: "Rudraaksh + Gomti Chakra Tree",
    price: "$58 USD",
    category: "Spiritual Trees",
    image: productImagePath("rudraksha-gomti-chakra-tree.svg"),
  },
  {
    id: "black-obsidian-tower",
    name: "Black Obsidian Tower",
    price: "$36 USD",
    category: "Crystal Towers",
    image: productImagePath("black-obsidian-tower.svg"),
  },
  {
    id: "reiki-healing-grid-box",
    name: "Reiki Healing Grid Box",
    price: "$62 USD",
    category: "Reiki Tools",
    image: productImagePath("reiki-healing-grid-box.svg"),
  },
];

const ProductImage = ({ product }) => (
  <img
    src={product.image}
    alt={`${product.name} premium product image`}
    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    loading="lazy"
    decoding="async"
    width="1200"
    height="1500"
  />
);

const ProductCard = ({ product }) => (
  <article className="premium-card group relative flex h-full min-h-[29rem] overflow-hidden rounded-[2rem] border border-white/15 bg-[#1e1029] text-left shadow-[0_22px_62px_rgba(10,4,18,0.46)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#D4AF37]/70 hover:shadow-[0_28px_74px_rgba(212,175,55,0.22)] focus-within:border-[#D4AF37]/80 sm:min-h-[31rem]">
    <ProductImage product={product} />
    <div className="absolute inset-0 bg-gradient-to-b from-black/12 via-[#241131]/50 to-black/88 transition-opacity duration-500 group-hover:opacity-95" />
    <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-[#D4AF37]/55" />
    <div className="absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent opacity-60" />

    <div className="relative z-10 mt-auto flex min-h-[18rem] w-full flex-col justify-end p-6 sm:p-7">
      <p className="mb-3 w-fit rounded-full border border-[#D4AF37]/35 bg-black/30 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#F1D36B] shadow-[0_0_22px_rgba(212,175,55,0.18)] backdrop-blur-md">
        {product.category}
      </p>
      <h3 className="text-2xl leading-tight text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)] transition-colors duration-300 group-hover:text-[#F6D96C]">
        {product.name}
      </h3>
      <p className="mt-3 text-xl font-semibold text-[#D4AF37] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">{product.price}</p>
      <div className="my-5 h-px w-full bg-gradient-to-r from-[#D4AF37]/60 via-white/20 to-transparent" />
      <button className="rounded-full border border-[#D4AF37]/80 bg-black/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F1D36B] shadow-[0_0_24px_rgba(212,175,55,0.14)] backdrop-blur-md transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#21102d] hover:shadow-[0_0_34px_rgba(212,175,55,0.38)] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#4A2C5D]">
        Add To Cart
      </button>
    </div>
  </article>
);

const Estore = () => {
  return (
    <section className="section-shell relative overflow-hidden bg-[#4A2C5D] px-4 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(74,44,93,0.98),rgba(42,22,56,0.98))]" />
      <div className="container relative mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <span className="mb-3 inline-flex rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            Spiritual Essentials
          </span>
          <h2 className="section-heading mb-4 text-[#D4AF37]">Our Spiritual E-Store</h2>
          <p className="mx-auto max-w-2xl text-base leading-8 text-white/78 md:text-lg">
            Curated crystals, Rudraaksh, chakra tools, and Reiki essentials presented with polished, matching product imagery.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Estore;
