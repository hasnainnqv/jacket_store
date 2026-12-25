"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import {
  PRODUCT_NAME,
  SIZES,
  discountPercent,
  jacket,
  rupees,
  views,
} from "@/lib/jackets";

const JacketStage = dynamic(() => import("@/components/JacketStage"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-sm tracking-[0.22em] text-ink/50 uppercase">
      Studio loading
    </div>
  ),
});

const EMAIL = "s.hasnain.neduet@gmail.com";
const PHONE_DISPLAY = "0335 955 3593";
const PHONE_TEL = "+923359553593";
const WHATSAPP = "https://wa.me/923359553593";

export function Storefront() {
  const [viewId, setViewId] = useState(views[0].id);
  const [size, setSize] = useState<(typeof SIZES)[number] | null>(null);
  const [bagSize, setBagSize] = useState<(typeof SIZES)[number] | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState(
    `I want the ${PRODUCT_NAME}.`,
  );

  const view = views.find((item) => item.id === viewId) ?? views[0];
  const off = discountPercent(jacket.originalPrice, jacket.salePrice);

  function selectView(id: string) {
    setViewId(id);
  }

  function addToBag() {
    if (!size) {
      setNotice("Pick a size before adding it to the bag.");
      return;
    }
    setBagSize(size);
    setNotice(`${jacket.colorName} · size ${size} is in your bag.`);
    setDraft(`I want the ${PRODUCT_NAME}, size ${size}.`);
    setBagOpen(true);
  }

  function orderFromBag() {
    if (!bagSize) return;
    setDraft(`I want the ${PRODUCT_NAME}, size ${bagSize}. Please confirm the order.`);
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
            <a href="#views" className="hover:text-volt">
              Views
            </a>
            <a href="#contact" className="hover:text-volt">
              Contact
            </a>
          </nav>
          <button type="button" className="ghost-btn" onClick={() => setBagOpen(true)}>
            Bag {bagSize ? "1" : "0"}
          </button>
        </div>
      </header>

      <section id="studio" className="grid min-h-screen lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative mt-16 flex h-[78vh] min-h-[520px] flex-col bg-[#101114] lg:mt-0 lg:h-screen">
          <div className="relative min-h-0 flex-1">
            {view.kind === "model" ? (
              <JacketStage jacket={jacket} />
            ) : view.image ? (
              <Image
                src={view.image}
                alt={view.alt}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-contain p-6 sm:p-10"
              />
            ) : null}
            <div className="pointer-events-none absolute left-5 top-5 flex flex-col gap-2">
              <p className="text-[11px] tracking-[0.28em] text-paper/70 uppercase">
                {view.kind === "model" ? "Drag to turn · scroll to zoom" : `Photo · ${view.label}`}
              </p>
              <span className="w-fit bg-volt px-2 py-1 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase">
                In stock
              </span>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto px-4 py-4">
            {views.map((item) => {
              const selected = item.id === view.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectView(item.id)}
                  className={`flex w-[4.6rem] shrink-0 flex-col items-center gap-1 border p-1 ${
                    selected ? "border-volt" : "border-white/15 hover:border-white/40"
                  }`}
                >
                  <span className="relative grid h-14 w-full place-items-center overflow-hidden bg-black">
                    {item.kind === "model" ? (
                      <span
                        className="h-full w-full"
                        style={{
                          background:
                            "linear-gradient(160deg, #2a2c31 0 28%, #f0c31a 28% 52%, #2a2c31 52% 100%)",
                        }}
                      />
                    ) : item.image ? (
                      <Image src={item.image} alt="" fill sizes="74px" className="object-cover" />
                    ) : null}
                  </span>
                  <span className="pb-0.5 text-[10px] tracking-[0.12em] text-paper/80 uppercase">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-12 lg:pt-24">
          <p className="text-[11px] tracking-[0.32em] text-volt uppercase">Karachi drop · PKR</p>
          <h1 className="font-display mt-4 text-6xl leading-[0.86] sm:text-7xl">
            YELLOW.
            <br />
            BLACK.
            <br />
            ONE JACKET.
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
            <p className="label">View · {view.label}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {views.map((item) => {
                const selected = item.id === view.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectView(item.id)}
                    className={`h-11 px-3 text-sm tracking-[0.14em] uppercase ${
                      selected
                        ? "bg-paper text-ink"
                        : "border border-white/20 text-paper hover:border-volt"
                    }`}
                  >
                    {item.label}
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

          <button type="button" className="volt-btn mt-8" onClick={addToBag}>
            Add to bag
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
          YELLOW FRONT · BLACK BACK · FULL ZIP · CITY MILES · RUPEE DROP · ONE JACKET · YELLOW
          FRONT · BLACK BACK · FULL ZIP · CITY MILES · RUPEE DROP · ONE JACKET ·
        </p>
      </div>

      <section id="views" className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-5xl leading-none sm:text-6xl">THE VIEWS</h2>
          <p className="max-w-xs text-sm leading-6 text-paper/65">
            One yellow and black jacket. Open the 3D studio, or pick a photo.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {views.map((item) => {
            const selected = item.id === view.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  selectView(item.id);
                  document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative overflow-hidden border text-left ${
                  selected ? "border-volt" : "border-white/12 hover:border-white/40"
                }`}
              >
                <span className="relative block h-64 bg-black">
                  {item.kind === "model" ? (
                    <span
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 42%, #f0c31a55, transparent 42%), linear-gradient(165deg, #3a3c42, #111114 70%)",
                      }}
                    />
                  ) : item.image ? (
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-contain"
                    />
                  ) : null}
                </span>
                <span className="block px-5 py-5">
                  <span className="block text-[11px] tracking-[0.22em] text-paper/50 uppercase">
                    {item.kind === "model" ? "Drag to orbit" : "Still"}
                  </span>
                  <span className="mt-2 block font-display text-3xl leading-none">{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-px bg-white/10 sm:grid-cols-3">
          {[
            ["Shell", "Yellow and black puffer, full zip, rib cuffs and hem."],
            ["Fit", "Regular. Sizes S through XL."],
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
            Ask about size or the yellow and black jacket. The form opens your email app with the
            message already written.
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
          <span>Runhouse · Nike yellow black drop</span>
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
            {bagSize ? (
              <div className="mt-8 flex flex-1 flex-col">
                <p className="text-[11px] tracking-[0.22em] text-paper/50 uppercase">{PRODUCT_NAME}</p>
                <p className="mt-2 font-display text-4xl leading-none">
                  {jacket.colorName} · {bagSize}
                </p>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl">{rupees(jacket.salePrice)}</span>
                  <span className="text-paper/40 line-through">{rupees(jacket.originalPrice)}</span>
                </p>
                <button
                  type="button"
                  className="mt-6 w-fit text-sm text-paper/60 underline-offset-4 hover:text-sale hover:underline"
                  onClick={() => {
                    setBagSize(null);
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
                Nothing in here yet. The yellow and black jacket is in stock.
              </p>
            )}
          </aside>
        </div>
      ) : null}
    </div>
  );
}
