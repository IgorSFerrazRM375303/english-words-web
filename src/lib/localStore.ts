/**
 * Valor guardado no localStorage que os componentes acompanham com useSyncExternalStore.
 * Avisa os componentes quando o valor muda nesta aba ou em outra aba do mesmo site.
 */
export interface LocalStore<T> {
  subscribe: (onChange: () => void) => () => void;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  set: (value: T) => void;
}

export function createLocalStore<T>(
  key: string,
  initial: T,
  parse: (raw: string) => T,
  serialize: (value: T) => string | null,
): LocalStore<T> {
  const listeners = new Set<() => void>();
  // useSyncExternalStore exige o mesmo objeto enquanto o valor não muda
  let cachedRaw: string | null = null;
  let cachedValue: T = initial;

  function read(): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      // localStorage bloqueado (modo privado de alguns navegadores, cookies desativados)
      return null;
    }
  }

  function getSnapshot(): T {
    const raw = read();
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      try {
        cachedValue = raw === null ? initial : parse(raw);
      } catch {
        cachedValue = initial;
      }
    }
    return cachedValue;
  }

  function notify() {
    listeners.forEach((listener) => listener());
  }

  function onStorage(event: StorageEvent) {
    if (event.key === key || event.key === null) notify();
  }

  return {
    subscribe(onChange) {
      listeners.add(onChange);
      if (listeners.size === 1) window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(onChange);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },
    getSnapshot,
    getServerSnapshot: () => initial,
    set(value) {
      const raw = serialize(value);
      try {
        if (raw === null) localStorage.removeItem(key);
        else localStorage.setItem(key, raw);
      } catch {
        // Sem localStorage, a escolha vale só até recarregar a página
        cachedRaw = raw;
        cachedValue = value;
      }
      notify();
    },
  };
}
