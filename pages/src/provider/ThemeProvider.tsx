import { ThemeProvider } from '@emotion/react';
import { PaletteMode, ThemeOptions, createTheme } from '@mui/material';
import { ReactElement, createContext, useMemo, useState } from 'react';

export const ColorModeContext = createContext({
  toggleColorMode: () => {},
  change: (_mode: 'dark' | 'light') => {},
  mode: () => {
    return '' as PaletteMode;
  },
});

const fontFamily = [
  'Pretendard',
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  '"Apple SD Gothic Neo"',
  '"Malgun Gothic"',
  'sans-serif',
].join(', ');

const monoFontFamily = [
  '"JetBrains Mono"',
  '"SF Mono"',
  'ui-monospace',
  'Menlo',
  'Consolas',
  '"Liberation Mono"',
  'monospace',
].join(', ');

const getDesignTokens = (mode: PaletteMode) =>
  ({
    palette: {
      mode,
      ...(mode === 'light'
        ? {
            primary: {
              main: '#0e7a5f',
              light: '#14a37e',
              dark: '#0a5c48',
              contrastText: '#ffffff',
            },
            secondary: {
              main: '#475467',
              light: '#667085',
              dark: '#344054',
              contrastText: '#ffffff',
            },
            divider: '#e4e7ec',
            text: {
              primary: '#101828',
              secondary: '#475467',
              disabled: '#98a2b3',
            },
            background: {
              default: '#fbfbfa',
              paper: '#ffffff',
            },
          }
        : {
            primary: {
              main: '#2fbf9b',
              light: '#5fd3b3',
              dark: '#1f9d7c',
              contrastText: '#06231b',
            },
            secondary: {
              main: '#98a2b3',
              light: '#d0d5dd',
              dark: '#667085',
              contrastText: '#101828',
            },
            divider: '#232a33',
            background: {
              default: '#0b0f14',
              paper: '#12181f',
            },
            text: {
              primary: '#f2f4f7',
              secondary: '#98a2b3',
              disabled: '#475467',
            },
          }),
    },
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily,
      h1: {
        fontSize: 'clamp(2.5rem, 6vw, 4rem)',
        fontWeight: 800,
        lineHeight: 1.12,
        letterSpacing: '-0.03em',
      },
      h2: {
        fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
        fontWeight: 750,
        lineHeight: 1.2,
        letterSpacing: '-0.025em',
      },
      h3: {
        fontSize: 'clamp(1.5rem, 3vw, 2rem)',
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: '-0.02em',
      },
      h4: {
        fontSize: 'clamp(1.375rem, 2.5vw, 1.75rem)',
        fontWeight: 700,
        lineHeight: 1.3,
        letterSpacing: '-0.02em',
      },
      h5: { fontWeight: 650, letterSpacing: '-0.01em' },
      h6: { fontWeight: 650, letterSpacing: '-0.01em' },
      body1: { fontSize: '1rem', lineHeight: 1.7 },
      body2: { fontSize: '0.875rem', lineHeight: 1.65 },
      button: { fontWeight: 600, letterSpacing: 0 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
            boxShadow: 'none',
            '&:hover': { boxShadow: 'none' },
          },
          sizeLarge: {
            padding: '10px 22px',
            fontSize: '1rem',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          outlined: {
            borderColor: mode === 'light' ? '#e4e7ec' : '#232a33',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 600 },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontFamily,
            WebkitFontSmoothing: 'antialiased',
            textRendering: 'optimizeLegibility',
          },
          'code, pre': {
            fontFamily: monoFontFamily,
          },
          '::selection': {
            backgroundColor: mode === 'light' ? '#bfe9db' : '#14532d',
          },
        },
      },
    },
  } as ThemeOptions);

export default function CustomThemeProvider({
  children,
}: {
  children: ReactElement;
}) {
  const [mode, setMode] = useState<PaletteMode>('light');
  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode: PaletteMode) =>
          prevMode === 'light' ? 'dark' : 'light',
        );
      },
      change(mode: 'dark' | 'light') {
        setMode(mode);
      },
      mode: () => {
        return mode;
      },
    }),
    [mode],
  );

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
}
