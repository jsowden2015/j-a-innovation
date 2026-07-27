import {
    BARO_CYCLE_MS,
    BARO_NEXT_ARRIVAL_ISO,
    BARO_RELAY_NODE,
    BARO_RELAY_PLANET,
    BARO_RELAY_PLANET_WIKI,
    BARO_VISIT_DURATION_MS
} from './baro-ki-teer.config';

export type BaroPhase = 'waiting' | 'active';

export interface BaroSnapshot {
    phase: BaroPhase;
    arrivalStart: Date;
    visitEnd: Date;
    countdownMs: number;
    countdownLabel: string;
    relayNode: string;
    relayPlanet: string;
    relayPlanetWiki: string;
    /** Single-line for compact variant */
    relayLine: string;
}

function pad2(n: number): string {
    return n.toString().padStart(2, '0');
}

/** Matches Warframe Wiki style: "00 days 08 hr. 16 min. 27 sec." */
function formatCountdownWiki(ms: number): string {
    if (0 >= ms) {
        return '00 days 00 hr. 00 min. 00 sec.';
    }
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    return `${pad2(days)} days ${pad2(hours)} hr. ${pad2(minutes)} min. ${pad2(seconds)} sec.`;
}

/**
 * Walks forward in 14-day steps from the configured arrival until the current visit window
 * overlaps `now`, matching biweekly Baro appearances.
 */
export function getBaroSnapshot(nowMs: number): BaroSnapshot {
    let arrivalStart = new Date(BARO_NEXT_ARRIVAL_ISO).getTime();
    if (Number.isNaN(arrivalStart)) {
        arrivalStart = nowMs;
    }

    let visitEnd = arrivalStart + BARO_VISIT_DURATION_MS;

    while (visitEnd <= nowMs) {
        arrivalStart += BARO_CYCLE_MS;
        visitEnd = arrivalStart + BARO_VISIT_DURATION_MS;
    }

    const arrivalDate = new Date(arrivalStart);
    const endDate = new Date(visitEnd);
    const relayLine = `${BARO_RELAY_NODE}, ${BARO_RELAY_PLANET}`;

    if (nowMs >= arrivalStart && nowMs < visitEnd) {
        return {
            phase: 'active',
            arrivalStart: arrivalDate,
            visitEnd: endDate,
            countdownMs: visitEnd - nowMs,
            countdownLabel: formatCountdownWiki(visitEnd - nowMs),
            relayNode: BARO_RELAY_NODE,
            relayPlanet: BARO_RELAY_PLANET,
            relayPlanetWiki: BARO_RELAY_PLANET_WIKI,
            relayLine
        };
    }

    return {
        phase: 'waiting',
        arrivalStart: arrivalDate,
        visitEnd: endDate,
        countdownMs: arrivalStart - nowMs,
        countdownLabel: formatCountdownWiki(arrivalStart - nowMs),
        relayNode: BARO_RELAY_NODE,
        relayPlanet: BARO_RELAY_PLANET,
        relayPlanetWiki: BARO_RELAY_PLANET_WIKI,
        relayLine
    };
}
