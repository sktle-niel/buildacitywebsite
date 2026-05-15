/// <reference types="vite/client" />

// Allow importing CSS from node_modules in TS build.
declare module 'keep-react/css' {
  const css: string;
  export default css;
}

declare module '*.{css}' {
  const css: string;
  export default css;
}


