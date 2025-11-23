import { useState } from "react";
import comidaData from "../data/menu-comida.json";
import bebidaData from "../data/menu-bebida.json";
import type { MenuSection } from "../types/menu";

const comidaMenu = comidaData as MenuSection[];
const bebidaMenu = bebidaData as MenuSection[];

function formatPrice(price: number): string {
  return price.toFixed(2).replace(".", ",") + " €";
}

function Menu() {
  const [activeMenu, setActiveMenu] = useState<"comida" | "bebida">("comida");
  const sections = activeMenu === "comida" ? comidaMenu : bebidaMenu;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      {/* HEADER con inspiración natural */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm z-10">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <div className="text-center mb-6">
            <h1 className="text-5xl font-light tracking-wide text-stone-700 mb-1">
              El Morendal
            </h1>
            <div className="w-24 h-0.5 bg-amber-600/50 mx-auto mb-2" />
            <p className="text-lg text-stone-500 font-light">
              Nuestra carta
            </p>
          </div>

          {/* Toggle minimalista */}
          <div className="flex justify-center gap-8 text-sm">
            <button
              onClick={() => setActiveMenu("comida")}
              className={`pb-2 transition-all duration-300 font-light tracking-wide
                ${
                  activeMenu === "comida"
                    ? "text-amber-700 border-b-2 border-amber-600"
                    : "text-stone-400 hover:text-stone-600"
                }`}
            >
              Comida
            </button>
            <button
              onClick={() => setActiveMenu("bebida")}
              className={`pb-2 transition-all duration-300 font-light tracking-wide
                ${
                  activeMenu === "bebida"
                    ? "text-amber-700 border-b-2 border-amber-600"
                    : "text-stone-400 hover:text-stone-600"
                }`}
            >
              Bebida
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-3xl mx-auto px-6 py-12">
        {sections.map((section) => (
          <section key={section.section} className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-xl font-light tracking-widest uppercase text-stone-600 mb-2">
                {section.section}
              </h2>
              <div className="w-14 h-px bg-stone-300 mx-auto" />
            </div>

            <div className="space-y-8">
              {section.items.map((item) => (
                <article
                key={item.name}
                className="flex items-start gap-4 group"
              >
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="text-lg font-normal text-stone-800 group-hover:text-amber-800 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex-1 border-b border-dotted border-stone-300 mb-1" />
                    <span className="text-lg font-light text-amber-700">
                      {formatPrice(item.price)}
                    </span>
                  </div>
              
                  {item.description && (
                    <p className="text-base text-stone-500 font-light leading-relaxed">
                      {item.description}
                    </p>
                  )}
              
                  {item.allergens && item.allergens.length > 0 && (
                    <p className="mt-2 text-sm text-stone-400 font-light italic">
                      Alérgenos: {item.allergens.join(", ")}
                    </p>
                  )}
                </div>
              </article>
              
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* FOOTER */}
      <footer className="max-w-3xl mx-auto px-6 py-8 text-center border-t border-stone-200">
        <p className="text-xs text-stone-400 font-light mb-2">
          Pregunta por alérgenos a nuestro personal
        </p>
        <p className="text-xs text-stone-300 font-light">
          Carta digital · El Morendal
        </p>
      </footer>
    </div>
  );
}

export default Menu;
