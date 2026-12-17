"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import {
  PRODUCT_NAME,
  SIZES,
  discountPercent,
  jackets,
  rupees,
  type Jacket,
} from "@/lib/jackets";

const JacketStage = dynamic(() => import("@/components/JacketStage"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-sm tracking-[0.22em] text-paper/50 uppercase">
      Studio loading
    </div>
  ),
});

const EMAIL = "s.hasnain.neduet@gmail.com";
const PHONE_DISPLAY = "0335 955 3593";
const PHONE_TEL = "+923359553593";
const WHATSAPP = "https://wa.me/923359553593";

type BagLine = {
  jacketId: string;
  size: (typeof SIZES)[number];
};

export function Storefront() {
  const [activeId, setActiveId] = useState(jackets[0].id);
  const [size, setSize] = useState<(typeof SIZES)[number] | null>(null);
  const [bag, setBag] = useState<BagLine | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState("I want to ask about the Nike Windrunner Jacket.");

  const jacket = jackets.find((item) => item.id === activeId) ?? jackets[0];
  const off = discountPercent(jacket.originalPrice, jacket.salePrice);
  const bagJacket = useMemo(
    () => jackets.find((item) => item.id === bag?.jacketId) ?? null,
    [bag],
  );

  function selectJacket(next: Jacket) {
    setActiveId(next.id);
    setNotice("");
    setDraft(
      next.inStock
        ? `I want the ${PRODUCT_NAME} in ${next.colorName}${size ? `, size ${size}` : ""}.`
        : `Is the ${PRODUCT_NAME} in ${next.colorName} coming back in stock?`,
    );
  }

  function addToBag() {
    if (!jacket.inStock) {
      setNotice("This color is out of stock.");
      return;
    }
    if (!size) {
      setNotice("Pick a size before adding it to the bag.");
      return;
    }
    setBag({ jacketId: jacket.id, size });
    setNotice(`${jacket.colorName} · size ${size} is in your bag.`);
    setDraft(`I want the ${PRODUCT_NAME} in ${jacket.colorName}, size ${size}.`);
    setBagOpen(true);
  }

  function orderFromBag() {
    if (!bag || !bagJacket) return;
    setDraft(
      `I want the ${PRODUCT_NAME} in ${bagJacket.colorName}, size ${bag.size}. Please confirm the order.`,
    );
    setBagOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-full">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-ink/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <a href="#studio" className="font-display text-2xl leading-none tracking-wide">
            RUNHOUSE
          </a>
          <nav className="hidden items-center gap-7 text-xs tracking-[0.22em] uppercase sm:flex">
            <a href="#studio" className="hover:text-volt">
              Studio
            </a>
            <a href="#colors" className="hover:text-volt">
              Colors
            </a>
            <a href="#contact" className="hover:text-volt">
              Contact
            </a>
          </nav>
          <button type="button" className="ghost-btn" onClick={() => setBagOpen(true)}>
            Bag {bag ? "1" : "0"}
          </button>
        </div>
      </header>

      <section id="studio" className="grid min-h-screen lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative mt-16 h-[72vh] min-h-[460px] lg:mt-0 lg:h-auto">
          <JacketStage jacket={jacket} />
          <div className="pointer-events-none absolute left-5 top-5 flex flex-col gap-2">
            <p className="text-[11px] tracking-[0.28em] text-ink/80 uppercase">
              Drag to turn · scroll to zoom
            </p>
            {jacket.inStock ? (
              <span className="w-fit bg-volt px-2 py-1 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase">
                In stock
              </span>
            ) : (
              <span className="w-fit border border-sale bg-ink/70 px-2 py-1 text-[11px] font-semibold tracking-[0.16em] text-sale uppercase">
                Out of stock
              </span>
            )}
          </div>
          <p className="pointer-events-none absolute bottom-5 left-5 max-w-xs text-sm text-ink/70">
            {jacket.colorName} shell. Drag to orbit, scroll to step closer.
          </p>
        </div>

        <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-12 lg:pt-24">
          <p className="text-[11px] tracking-[0.32em] text-volt uppercase">Karachi drop · PKR</p>
          <h1 className="font-display mt-4 text-6xl leading-[0.86] sm:text-7xl">
            THREE
            <br />
            COLORS.
            <br />
            ONE SHELL.
          </h1>
          <p className="mt-5 text-sm tracking-[0.18em] text-paper/55 uppercase">{PRODUCT_NAME}</p>
          <p className="mt-4 max-w-md text-base leading-7 text-paper/80">{jacket.note}</p>

          <div className="mt-8 flex items-end gap-5">
            <p className="font-display text-6xl leading-none sm:text-7xl">{rupees(jacket.salePrice)}</p>
            <div className="pb-1">
              <p className="text-sm font-semibold tracking-[0.14em] text-sale uppercase">{off}% off</p>
              <p className="text-xl text-paper/45 line-through">{rupees(jacket.originalPrice)}</p>
            </div>
          </div>

          <div className="mt-8">
            <p className="label">Color · {jacket.colorName}</p>
            <div className="mt-3 flex gap-3">
              {jackets.map((item) => {
                const selected = item.id === jacket.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`${item.colorName}${item.inStock ? ", in stock" : ", out of stock"}`}
                    aria-pressed={selected}
                    onClick={() => selectJacket(item)}
                    className={`relative h-12 w-12 rounded-full border-2 ${selected ? "border-volt" : "border-white/20"}`}
                    style={{ background: item.shell }}
                  >
                    {item.inStock ? null : (
                      <span className="absolute inset-1 rounded-full border border-sale/80" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7">
            <p className="label">Size</p>
            <div className="mt-3 flex gap-2">
              {SIZES.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={size === option}
                  onClick={() => setSize(option)}
                  className={`h-11 min-w-11 px-3 text-sm tracking-[0.14em] ${
                    size === option
                      ? "bg-paper text-ink"
                      : "border border-white/20 text-paper hover:border-volt"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="volt-btn mt-8 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-paper/40"
            onClick={addToBag}
            disabled={!jacket.inStock}
          >
            {jacket.inStock ? "Add to bag" : "Out of stock"}
          </button>
          {notice ? (
            <p className="mt-3 text-sm text-paper/75" role="status">
              {notice}
            </p>
          ) : null}
          <a href="#contact" className="mt-4 text-sm text-paper/60 underline-offset-4 hover:text-volt hover:underline">
            Or send a note from the contact desk
          </a>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-volt text-ink">
        <p className="marquee font-display py-3 text-2xl tracking-wide">
          WIND SHELL · FULL ZIP · CITY MILES · RUPEE DROP · TWO GONE · ONE LEFT · WIND SHELL · FULL
          ZIP · CITY MILES · RUPEE DROP · TWO GONE · ONE LEFT ·
        </p>
      </div>

      <section id="colors" className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-5xl leading-none sm:text-6xl">THE RAIL</h2>
          <p className="max-w-xs text-sm leading-6 text-paper/65">
            Same jacket, three colors. Prices stay in rupees. The crossed figure is the old price.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {jackets.map((item) => {
            const cut = discountPercent(item.originalPrice, item.salePrice);
            const selected = item.id === jacket.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  selectJacket(item);
                  document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative overflow-hidden border p-5 text-left ${
                  selected ? "border-volt" : "border-white/12 hover:border-white/40"
                }`}
              >
                <span
                  className="block h-40"
                  style={{
                    background: `radial-gradient(circle at 50% 40%, ${item.stripe}33, transparent 46%), linear-gradient(160deg, ${item.shell}, ${item.rib})`,
                  }}
                />
                <span className="mt-5 block text-[11px] tracking-[0.22em] uppercase text-paper/50">
                  {item.inStock ? "In stock" : "Out of stock"}
                </span>
                <span className="mt-2 block font-display text-3xl leading-none">{item.colorName}</span>
                <span className="mt-4 flex items-baseline gap-3">
                  <span className="text-lg">{rupees(item.salePrice)}</span>
                  <span className="text-sm text-paper/40 line-through">{rupees(item.originalPrice)}</span>
                  <span className="text-xs font-semibold tracking-[0.12em] text-sale uppercase">
                    {cut}% off
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-px bg-white/10 sm:grid-cols-3">
          {[
            ["Shell", "Light wind jacket, full zip, rib cuffs and hem."],
            ["Fit", "Regular. Sizes S through XL on the in-stock color."],
            ["Desk", "Orders are confirmed by email, call, or WhatsApp."],
          ].map(([title, copy]) => (
            <div key={title} className="bg-ink px-6 py-8">
              <p className="label">{title}</p>
              <p className="mt-3 text-lg leading-7">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-[11px] tracking-[0.32em] text-volt uppercase">Contact desk</p>
          <h2 className="font-display mt-4 text-6xl leading-[0.88] sm:text-7xl">
            TALK
            <br />
            BEFORE
            <br />
            IT&apos;S GONE.
          </h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-paper/75">
            Ask about size, the black jacket, or when red and navy return. The form opens your
            email app with the message already written.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-lg">
            <a className="w-fit hover:text-volt" href={`tel:${PHONE_TEL}`}>
              {PHONE_DISPLAY}
            </a>
            <a className="w-fit break-all hover:text-volt" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a className="w-fit text-sm tracking-[0.18em] uppercase hover:text-volt" href={WHATSAPP}>
              WhatsApp
            </a>
          </div>
        </div>
        <ContactForm draft={draft} />
      </section>

      <footer className="border-t border-white/10 px-5 py-6 text-xs tracking-[0.16em] text-paper/45 uppercase">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3">
          <span>Runhouse · Nike Windrunner drop</span>
          <span>Prices in Pakistani rupees</span>
        </div>
      </footer>

      {bagOpen ? (
        <div className="fixed inset-0 z-40">
          <button
            type="button"
            className="absolute inset-0 bg-black/65"
            aria-label="Close bag"
            onClick={() => setBagOpen(false)}
          />
          <aside className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-[#12110e] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-4xl">BAG</h2>
              <button type="button" className="ghost-btn" onClick={() => setBagOpen(false)}>
                Close
              </button>
            </div>
            {bag && bagJacket ? (
              <div className="mt-8 flex flex-1 flex-col">
                <p className="text-[11px] tracking-[0.22em] text-paper/50 uppercase">{PRODUCT_NAME}</p>
                <p className="mt-2 font-display text-4xl leading-none">
                  {bagJacket.colorName} · {bag.size}
                </p>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl">{rupees(bagJacket.salePrice)}</span>
                  <span className="text-paper/40 line-through">{rupees(bagJacket.originalPrice)}</span>
                </p>
                <button
                  type="button"
                  className="mt-6 w-fit text-sm text-paper/60 underline-offset-4 hover:text-sale hover:underline"
                  onClick={() => {
                    setBag(null);
                    setNotice("Bag cleared.");
                  }}
                >
                  Remove
                </button>
                <button type="button" className="volt-btn mt-auto" onClick={orderFromBag}>
                  Confirm through the desk
                </button>
              </div>
            ) : (
              <p className="mt-10 text-base leading-7 text-paper/75">
                Nothing in here yet. Black is the color still in stock.
              </p>
            )}
          </aside>
        </div>
      ) : null}
    </div>
  );
}
