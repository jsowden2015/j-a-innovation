/**
 * Baro Ki'Teer (Void Trader) schedule for the widget.
 * He visits for up to 48h, then returns on a ~14-day cadence.
 *
 * `BARO_NEXT_ARRIVAL_ISO` must be the **exact UTC moment** his inventory goes live (Ducat kiosk
 * timer / `when baro` in Region). Nudge this to match the wiki / Ducat kiosk (often ~13:00 UTC
 * for PC visit start, not 14:00).
 *
 * Wiki: https://wiki.warframe.com/w/Baro_Ki%27Teer
 */
/** April 3 (visit Friday), 13:00 UTC — aligned with ~8h wiki countdown vs 14:00 showing ~9h. */
export const BARO_NEXT_ARRIVAL_ISO = '2026-04-03T13:00:00.000Z';

export const BARO_RELAY_NODE = 'Strata Relay';

export const BARO_RELAY_PLANET = 'Earth';

export const BARO_RELAY_PLANET_WIKI = 'https://wiki.warframe.com/w/Earth';

/** Typical maximum stay (wiki: up to 48 hours). */
export const BARO_VISIT_DURATION_MS = 48 * 60 * 60 * 1000;

/** Biweekly cadence between visit *start* times. */
export const BARO_CYCLE_MS = 14 * 24 * 60 * 60 * 1000;
