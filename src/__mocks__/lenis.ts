// Jest cannot load Lenis (ESM only), and the smooth-scroll hook is off under jsdom anyway.
export default class Lenis {
  raf() {}
  scrollTo() {}
  destroy() {}
}
