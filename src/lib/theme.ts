import { createLocalStore } from "@/lib/localStore";

/** "system" segue a preferência do sistema operacional. */
export type Theme = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "english-words:theme";

export const themeStore = createLocalStore<Theme>(
  THEME_STORAGE_KEY,
  "system",
  (raw) => (raw === "light" || raw === "dark" ? raw : "system"),
  // "system" não precisa ser guardado: é o padrão
  (theme) => (theme === "system" ? null : theme),
);

/** Aplica o tema na tag <html>. Sem o atributo, o CSS segue a preferência do sistema. */
export function applyTheme(theme: Theme) {
  if (theme === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", theme);
}

/**
 * Roda no <head>, antes da primeira pintura, para a página já abrir no tema escolhido.
 * Precisa ser JavaScript puro, sem imports: vai como texto dentro de uma tag <script>.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
