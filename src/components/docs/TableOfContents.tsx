"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const pathname = usePathname();

  useEffect(() => {
    // Aguardar um pequeno delay para garantir que o conteúdo foi renderizado
    const timer = setTimeout(() => {
      // Extrair todos os h2 e h3 do conteúdo
      const article = document.querySelector("article, .prose, main");
      if (!article) return;

      const elements = article.querySelectorAll("h2, h3");
      const items: TocItem[] = [];

      elements.forEach((element) => {
        // Gerar ID a partir do texto
        const text = element.textContent || "";
        const id = element.id || text
          .toLowerCase()
          .replace(/[^\w\s-]/g, "") // Remove caracteres especiais
          .replace(/\s+/g, "-")      // Substitui espaços por hífens
          .replace(/--+/g, "-")      // Remove hífens duplicados
          .trim();
        
        // Adicionar ID ao elemento se não existir
        if (!element.id && id) {
          element.id = id;
        }

        if (text && id) {
          items.push({
            id: id,
            text: text,
            level: parseInt(element.tagName.charAt(1)),
          });
        }
      });

      setHeadings(items);

      // Intersection Observer para highlight do item ativo
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-100px 0px -66% 0px",
          threshold: 1.0,
        }
      );

      elements.forEach((element) => {
        if (element.id) {
          observer.observe(element);
        }
      });

      // Verificar hash da URL no carregamento
      if (window.location.hash) {
        const id = window.location.hash.slice(1);
        setActiveId(id);
      }

      return () => {
        elements.forEach((element) => {
          if (element.id) {
            observer.unobserve(element);
          }
        });
      };
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]); // Reagir a mudanças de rota

  if (headings.length === 0) {
    return (
      <div className="text-slate-500 text-sm">
        No headings found
      </div>
    );
  }

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
      // Atualizar URL sem scroll
      window.history.pushState(null, "", `#${id}`);
      setActiveId(id);
    }
  };

  return (
    <nav className="space-y-1">
      {headings.map((heading) => (
        <div
          key={heading.id}
          className={`
            ${heading.level === 3 ? "ml-4 flex items-start gap-2" : ""}
          `}
        >
          {heading.level === 3 && (
            <span className={`
              mt-1.5 text-xs
              ${activeId === heading.id ? "text-blue-400" : "text-slate-500"}
            `}>
              •
            </span>
          )}
          <a
            href={`#${heading.id}`}
            onClick={(e) => handleClick(e, heading.id)}
            className={`
              block py-1 transition-colors leading-5
              ${heading.level === 2 ? "text-sm font-medium" : "text-xs flex-1"}
              ${
                activeId === heading.id
                  ? "text-blue-400 font-medium"
                  : "text-slate-400 hover:text-slate-200"
              }
            `}
          >
            {heading.text}
          </a>
        </div>
      ))}
    </nav>
  );
}
