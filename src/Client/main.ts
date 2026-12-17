import { ArchiveAPI } from "./Data/ArchiveAPI.js";
import { ArchiveCache } from "./Data/ArchiveCache.js";
import { Formatter } from "./Formatting/Formatter.js";
import { Renderer } from "./Rendering/Renderer.js";
import { ArchiveLoader } from "./Data/ArchiveLoader.js";

const token = location.pathname.split("/")[2];

document.addEventListener("DOMContentLoaded", () => {
    const api = new ArchiveAPI(token);
    const cache = new ArchiveCache();
    const formatter = new Formatter(cache);
    const loader = new ArchiveLoader(api, cache);
    const renderer = new Renderer(api, cache, loader, formatter);

    renderer.initialize();
}, { once: true });
