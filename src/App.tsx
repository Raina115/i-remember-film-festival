import { useEffect } from "react";
import { useRoute } from "@/lib/router";
import Home from "@/pages/Home";
import Collection from "@/pages/Collection";
import FilmPage from "@/pages/FilmPage";
import MuseumEntrance from "@/pages/prototypes/MuseumEntrance";
import Compare from "@/pages/prototypes/Compare";
import Assets from "@/pages/Assets";

/**
 * I REMEMBER — three levels:
 *   #/                  01 Homepage      (Editorial Cover — chosen from prototypes A/B)
 *   #/collection        02 Circular film exhibition
 *   #/film/<slug>       03 Individual film page ×5
 * Studio routes: #/prototypes · #/prototype/a · #/prototype/b · #/assets
 */
export default function App() {
  const route = useRoute();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.name, route.name === "film" ? route.slug : ""]);

  const key = route.name === "film" ? `film-${route.slug}` : route.name === "proto" ? `proto-${route.which}` : route.name;

  let page;
  switch (route.name) {
    case "collection":
      page = <Collection />;
      break;
    case "film":
      page = <FilmPage slug={route.slug} />;
      break;
    case "prototypes":
      page = <Compare />;
      break;
    case "proto":
      page = route.which === "a" ? <Home /> : <MuseumEntrance />;
      break;
    case "assets":
      page = <Assets />;
      break;
    default:
      page = <Home />;
  }

  return (
    <div key={key}>
      {page}
      {route.name === "proto" && (
        <div className="fixed bottom-4 left-4 z-[60] flex items-center gap-4 bg-black/80 px-4 py-2 text-white backdrop-blur">
          <a href="#/prototype/a" className={`label ${route.which === "a" ? "text-[#e2662b]" : "opacity-70"}`}>A · Editorial</a>
          <a href="#/prototype/b" className={`label ${route.which === "b" ? "text-[#e2662b]" : "opacity-70"}`}>B · Museum</a>
          <a href="#/prototypes" className="label opacity-70">Compare</a>
        </div>
      )}
    </div>
  );
}
