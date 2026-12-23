// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// jsdom lacks these browser APIs; stub them so the real page can render.
window.matchMedia =
  window.matchMedia ||
  ((query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
    }) as unknown as MediaQueryList);

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
(globalThis as any).IntersectionObserver ||= ObserverStub;
(globalThis as any).ResizeObserver ||= ObserverStub;

Element.prototype.scrollTo = Element.prototype.scrollTo || (() => {});
window.HTMLElement.prototype.scrollIntoView = jest.fn();
window.scrollTo = (() => {}) as typeof window.scrollTo;
