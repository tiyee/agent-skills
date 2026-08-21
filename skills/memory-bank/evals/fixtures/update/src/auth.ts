export function authenticate(header: string): boolean {
  const token = header.replace(/^Bearer /, "");
  return header.startsWith("Bearer ") && token.split(".").length === 3;
}
