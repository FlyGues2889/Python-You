/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __PYODIDE_VERSION__: string;

declare module '@pyodide-cjk-font' {
  const url: string;
  export default url;
}
