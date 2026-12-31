export const TIMEFRAMES = ["1D", "1W", "1M", "1Y", "5Y"] as const;
export type Timeframe = (typeof TIMEFRAMES)[number];

// Ticker symbols: letters/digits, optionally with "." or "-" (e.g. BRK.B),
// limited to the 20 characters the database column allows.
const SYMBOL_PATTERN = /^[A-Za-z0-9][A-Za-z0-9.-]{0,19}$/;

// Largest share count the INTEGER column can hold.
const MAX_SHARES = 2_147_483_647;

export function isValidSymbol(value: unknown): value is string {
  return typeof value === "string" && SYMBOL_PATTERN.test(value);
}

export function isValidShareCount(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value > 0 &&
    value <= MAX_SHARES
  );
}

export function isTradeType(value: unknown): value is "BUY" | "SELL" {
  return value === "BUY" || value === "SELL";
}

export function isTimeframe(value: unknown): value is Timeframe {
  return (
    typeof value === "string" &&
    (TIMEFRAMES as readonly string[]).includes(value)
  );
}
