import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";
import logo from "@/assets/logo.png";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 lg:h-20 lg:px-10">
        <button className="lg:hidden text-forest" aria-label="Menu">
          <Menu className="h-5 w-5" />
        </button>

        <nav className="hidden lg:flex items-center gap-8 text-[13px] uppercase tracking-[0.18em] text-forest/80">
          <Link to="/" className="link-underline">Loja</Link>
          <a href="#unicas" className="link-underline">Peças Únicas</a>
          <a href="#categorias" className="link-underline">Categorias</a>
          <a href="#sustentabilidade" className="link-underline">Manifesto</a>
        </nav>

        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="Mustache Brechó" width={36} height={36} className="h-8 w-auto" />
          <span className="font-display text-xl font-medium tracking-tight text-forest hidden sm:inline">
            Mustache<span className="text-moss">.</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 text-forest">
          <button className="h-9 w-9 grid place-items-center rounded-full hover:bg-forest/5 transition" aria-label="Buscar">
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button className="h-9 w-9 grid place-items-center rounded-full hover:bg-forest/5 transition" aria-label="Login">
            <User className="h-[18px] w-[18px]" />
          </button>
          <button className="h-9 w-9 grid place-items-center rounded-full hover:bg-forest/5 transition" aria-label="Favoritos">
            <Heart className="h-[18px] w-[18px]" />
          </button>
          <button className="relative h-9 px-3 grid place-items-center rounded-full hover:bg-forest/5 transition group" aria-label="Sacola">
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-forest text-bone text-[10px] font-medium grid place-items-center">2</span>
          </button>
        </div>
      </div>
    </header>
  );
}
