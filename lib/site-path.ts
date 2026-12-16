export const homePath = process.env.NEXT_PUBLIC_MEC_BASE_PATH ? '/' : '/home';

const basePath = process.env.NEXT_PUBLIC_MEC_BASE_PATH ?? '';

export function routePath(path: string): string {
  return path.replace(/^\/home(?=[?#]|$)/, homePath);
}

export function sitePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;

  return basePath + routePath(path);
}
