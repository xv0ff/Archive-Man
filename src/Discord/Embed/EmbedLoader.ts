import type { EmbedFactories } from "./EmbedTypes.js";

import { makeHelpEmbeds } from "./HelpEmbeds.js";
import { makeArchiveEmbeds } from "./ArchiveEmbeds.js";
import { makeArchivesEmbeds } from "./ArchivesEmbeds.js";
import { makeMiscEmbeds } from "./MiscEmbeds.js";

export const loadEmbeds = (): EmbedFactories => ({
    ...makeHelpEmbeds(),
    ...makeArchiveEmbeds(),
    ...makeArchivesEmbeds(),
    ...makeMiscEmbeds()
});
