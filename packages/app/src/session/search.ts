import { parseSessionID } from "@mcode/util/session-mention"

export function looksLikeSessionID(value: string) {
  return parseSessionID(value) !== undefined
}
