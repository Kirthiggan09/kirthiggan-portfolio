import { createContext, ReactNode, useCallback, useContext, useState } from 'react';

export type CursorMode = 'default' | 'case' | 'drag' | 'toss' | 'magnetic';

interface CursorContextValue {
  mode: CursorMode;
  setMode: (mode: CursorMode) => void;
  resetMode: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  mode: 'default',
  setMode: () => {},
  resetMode: () => {},
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<CursorMode>('default');

  const setMode = useCallback((next: CursorMode) => {
    setModeState(next);
  }, []);

  const resetMode = useCallback(() => {
    setModeState('default');
  }, []);

  return (
    <CursorContext.Provider value={{ mode, setMode, resetMode }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
