export function isLink(text: string): boolean {
  return URL.canParse(text);
}