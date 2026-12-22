/**
 * Inline color tokens for admin-editable text.
 *
 * Format: `{c:#RRGGBB}colored text{/c}` and may be nested.
 * Example: `Build {c:#FFCA20}future-ready{/c} teams`
 */
export interface RichTextSegment {
  text: string;
  color?: string;
}

const COLOR_TOKEN_OPEN = /\{c:(#[0-9a-fA-F]{3,8})\}/;
const VALID_HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export function hasColorTokens(text: string): boolean {
  return typeof text === "string" && /\{c:#[0-9a-fA-F]{3,8}\}/.test(text);
}

function parseInto(input: string, inheritedColor: string | undefined, out: RichTextSegment[]): void {
  let rest = input;
  while (rest.length > 0) {
    const openMatch = COLOR_TOKEN_OPEN.exec(rest);
    if (!openMatch) {
      out.push({ text: rest, color: inheritedColor });
      return;
    }
    const openIndex = openMatch.index;
    const color = openMatch[1];
    const afterOpen = rest.slice(openIndex + openMatch[0].length);
    // Find the matching close for this open, honoring nested opens.
    let depth = 1;
    let cursor = 0;
    let closeIndex = -1;
    const nested = /\{c:#[0-9a-fA-F]{3,8}\}|\{\/c\}/g;
    let m: RegExpExecArray | null;
    while ((m = nested.exec(afterOpen)) !== null) {
      if (m[0] === "{/c}") {
        depth -= 1;
        if (depth === 0) {
          closeIndex = m.index;
          cursor = m.index;
          break;
        }
      } else {
        depth += 1;
      }
    }
    if (openIndex > 0) out.push({ text: rest.slice(0, openIndex), color: inheritedColor });
    if (closeIndex < 0) {
      // Unclosed token: keep the raw remainder so nothing silently disappears.
      out.push({ text: rest.slice(openIndex), color: inheritedColor });
      return;
    }
    const inner = afterOpen.slice(0, closeIndex);
    parseInto(inner, VALID_HEX.test(color) ? color : inheritedColor, out);
    rest = afterOpen.slice(cursor + "{/c}".length);
  }
}

export function parseColorTokens(text: string): RichTextSegment[] {
  if (!text) return [{ text: "" }];
  if (!hasColorTokens(text)) return [{ text }];
  const out: RichTextSegment[] = [];
  parseInto(text, undefined, out);
  return out.filter((segment) => segment.text.length > 0);
}

export function stripColorTokens(text: string): string {
  if (!text || !/\{c:#[0-9a-fA-F]{3,8}\}|\{\/c\}/.test(text)) return text;
  return text.replace(/\{c:#[0-9a-fA-F]{3,8}\}|\{\/c\}/g, "");
}
