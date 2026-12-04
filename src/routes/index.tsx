import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import AnysipApp from "../components/anysip/AnysipApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "anysip — Bebidas com o que tens em casa" },
      { name: "description", content: "Encontra smoothies, matcha, cafés e cocktails a partir dos ingredientes que tens em casa." },
      { property: "og:title", content: "anysip — Bebidas com o que tens em casa" },
      { property: "og:description", content: "Encontra smoothies, matcha, cafés e cocktails a partir dos ingredientes que tens em casa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ClientOnly fallback={<div className="min-h-screen bg-[#0b0b0b]" />}>
      <AnysipApp />
    </ClientOnly>
  );
}
