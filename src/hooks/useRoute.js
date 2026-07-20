import { useEffect, useState } from "react";

export function parseRoute(pathname = window.location.pathname) {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return { page: "home" };
  if (parts[0] === "about") return { page: "about" };
  if (parts[0] === "contact") return { page: "contact" };
  if (parts[0] === "project") return { page: "project", id: parts[1] };
  if (parts[0] === "works") return { page: "works", section: parts[1] || "best" };
  return { page: "home" };
}

export function useRoute() {
  const [route, setRoute] = useState(parseRoute);

  useEffect(() => {
    const handlePopState = () => setRoute(parseRoute());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const go = path => {
    window.history.pushState({}, "", path);
    setRoute(parseRoute());
    window.scrollTo(0, 0);
  };

  return [route, go];
}
