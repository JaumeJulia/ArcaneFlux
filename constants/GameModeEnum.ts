import {ImageSourcePropType} from "react-native";

export type GameModeInfo = {
    id: string,
    title: string,
    description: string,
    rules: string[],
    image: ImageSourcePropType
}

export type GameModeKey = "ARCANE_DRIFT" | "WILD_FLUX" | "CATACLYSM" | "RAGNAROK";

export const GameMode: Record<GameModeKey, GameModeInfo> = {
    ARCANE_DRIFT: {
        id: "ARCANE_DRIFT",
        title: "Arcane Drift",
        description: "This gamemode is for the ones who are curious about what tampering with the arcane feels like. Global events that can alter the game in various ways, just slightly and in a safe manner. It's perfect for a change in the regular matches without being overwhelming",
        rules: [
            "Only one global event active at a time",
            "Only minor effects",
            "Events can be cicled but the next event is random"
        ],
        image: require('../assets/images/arcane_drift.png')
    },
    WILD_FLUX: {
        id: "WILD_FLUX",
        title: "Wild Flux",
        description: "Wild flux is where the fun starts. Usage of the arcane is not being held by any guideline or any moral, changing the game in more impactful ways, while being under your control -ish. This is a mode where the arcane is very present and can act blissfully, hatefully or mixed",
        rules: [
            "Starting from one global event active at a time, up to three.",
            "Event spaces can be bought during the game.",
            "Effects can be of minor impact or high impact.", 
            "Every event can be cicled independetly, and on every cycle the type of event can be chosen between Buff, hate or mixed"
        ],
        image: require('../assets/images/wild_flux.png')
    },
    CATACLYSM: {
        id: "CATACLYSM",
        title: "Cataclysm",
        description: "Oh oh, something happened in the arcane. The planes shifted, the flux stopped so suddenly, you are all trapped in an immutable and unescapable reality that will greatly impact your strategies.",
        rules: [
            "Only one global event active at a time",
            "Only definitive effects",
            "The event can't be cycled"
        ],
        image: require('../assets/images/cataclysm.png')
    },
    RAGNAROK: {
        id: "RAGNAROK",
        title: "Ragnarok",
        description: "While the arcane is ever-changing, tampering with it inevitably makes all succumb to one final event, more impactful than any other event you would have encounter so far. Every act has its consequences, every path leads to the ragnarok. Will you be cautious or will you embrace the final battle?",
        rules: [
            "Only one global event active at a time",
            "All types of effects",
            "Events can be cycled and chosen between Buff, hate or mixed",
            "Every cycle feeds the doom meter and once it reaches its maximum length the definitive events can appear with a probability that increases every time",
            "once a definitive event appears cycles are forbidden"
        ],
        image: require('../assets/images/ragnarok.png')
    }
}