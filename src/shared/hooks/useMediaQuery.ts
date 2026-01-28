import { useEffect, useState } from "react";


export function useMediaQuery(query: string) {
const [matches, setMatches] = useState(false);


useEffect(() => {
if (typeof window === "undefined") return;


const media = window.matchMedia(query);
const onChange = () => setMatches(media.matches);


// set inicial
onChange();


// compat
if (media.addEventListener) media.addEventListener("change", onChange);
else media.addListener(onChange);


return () => {
if (media.removeEventListener) media.removeEventListener("change", onChange);
else media.removeListener(onChange);
};
}, [query]);


return matches;
}


export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)");