import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { Chrome } from './chrome';

const route = vi.hoisted(() => ({ path: '/' }));
vi.mock('next/navigation', () => ({
  usePathname: () => route.path,
  useRouter: () => ({ push: () => {} }),
}));

const render = (path: string) => {
  route.path = path;
  return renderToStaticMarkup(<Chrome />);
};

it('draws the lobby when the server calls the home page /index', () => {
  expect(render('/index')).toBe(render('/'));
  expect(render('/index')).not.toBe(render('/about'));
});
