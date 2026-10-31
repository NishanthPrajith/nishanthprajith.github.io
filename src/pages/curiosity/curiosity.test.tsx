import { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import Curiosity from './curiosity';

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.restoreAllMocks();
});

test('the sculpture cycles through three distinct shapes and returns to its initial form', () => {
  // React DOM rendering requires act; this is not a Testing Library render.
  // eslint-disable-next-line testing-library/no-unnecessary-act
  act(() => root.render(<Curiosity />));
  const button = container.querySelector('button')!;
  const initialRadius = container.querySelector('ellipse')!.getAttribute('rx');
  expect(button).toHaveAccessibleName(
    'Play with the sculpture: change its shape'
  );
  act(() => button.click());
  expect(container).toHaveTextContent('A different perspective.');
  expect(container.querySelector('ellipse')!.getAttribute('rx')).not.toBe(
    initialRadius
  );
  act(() => button.click());
  expect(container).toHaveTextContent('Room to play.');
  act(() => button.click());
  expect(container).toHaveTextContent('A little structure.');
  expect(container.querySelector('ellipse')!.getAttribute('rx')).toBe(
    initialRadius
  );
});
