// AdminExhibitionCreateRequest/AdminExhibitionUpdateRequest와 동일한 호스트 형식.
export const DOMAIN_INPUT_PATTERN = "(?=.{1,255}$)(?:localhost|[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)";

export const DEFAULT_EXHIBITION_BASE_DOMAIN = "exhibition.scg.sh";

export function buildDefaultDomainFromSlug(slug: string): string {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalized)) {
    return "";
  }
  return `${normalized}.${DEFAULT_EXHIBITION_BASE_DOMAIN}`;
}

export function isSafeExternalUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password;
  } catch {
    return false;
  }
}
