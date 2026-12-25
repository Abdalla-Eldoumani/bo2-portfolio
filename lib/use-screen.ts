import { usePathname } from 'next/navigation';

/** The route on screen. Vercel re-renders the home page under the path /index. */
export function useScreen() {
  const path = usePathname();
  return path === '/index' ? '/' : path;
}
