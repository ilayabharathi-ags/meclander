export const homePath = process.env.NEXT_PUBLIC_MEC_BASE_PATH ? '/dummy-home' : '/home';

const basePath = process.env.NEXT_PUBLIC_MEC_BASE_PATH ?? '';

export function sitePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;

  const localPath = path.replace(/^\/home(?=[?#]|$)/, homePath);
  return basePath + localPath;
}
