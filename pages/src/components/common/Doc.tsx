import {
  Box,
  Link,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { ReactNode } from 'react';
import CodeBlock from './CodeBlock';

/** `코드`와 **굵게** 인라인 표기를 렌더링한다. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <Box
              key={i}
              component="code"
              sx={{
                px: 0.6,
                py: 0.1,
                mx: 0.2,
                borderRadius: 1,
                bgcolor: (theme) =>
                  theme.palette.mode === 'light'
                    ? 'rgba(14,122,95,0.08)'
                    : 'rgba(47,191,155,0.14)',
                color: 'primary.main',
                fontFamily:
                  'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                fontSize: '0.875em',
                whiteSpace: 'nowrap',
              }}
            >
              {part.slice(1, -1)}
            </Box>
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Box component="section" id={id} sx={{ scrollMarginTop: 96, mb: 8 }}>
      <Typography variant="h3" sx={{ mb: 2.5 }}>
        {title}
      </Typography>
      <Stack gap={2}>{children}</Stack>
    </Box>
  );
}

export function Sub({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <Box sx={{ mt: 2 }}>
      {title && (
        <Typography variant="h5" sx={{ mb: 1.5 }}>
          {title}
        </Typography>
      )}
      <Stack gap={2}>{children}</Stack>
    </Box>
  );
}

export function P({ children }: { children: ReactNode }) {
  return (
    <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
      {typeof children === 'string' ? <Inline text={children} /> : children}
    </Typography>
  );
}

export function Code({
  language = 'javascript',
  code,
  filename,
}: {
  language?: string;
  code: string;
  filename?: string;
}) {
  return (
    <Box sx={{ '& > *': { my: '0 !important' } }}>
      <CodeBlock language={language} filename={filename} code={code.trim()} />
    </Box>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <Box component="ul" sx={{ m: 0, pl: 3, color: 'text.secondary' }}>
      {items.map((item) => (
        <Typography
          key={item}
          component="li"
          sx={{ lineHeight: 1.8, mb: 0.5 }}
        >
          <Inline text={item} />
        </Typography>
      ))}
    </Box>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.5,
        borderRadius: '12px',
        borderLeft: 4,
        borderLeftColor: 'primary.main',
        bgcolor: (theme) =>
          theme.palette.mode === 'light'
            ? 'rgba(14,122,95,0.05)'
            : 'rgba(47,191,155,0.07)',
      }}
    >
      <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
        {typeof children === 'string' ? <Inline text={children} /> : children}
      </Typography>
    </Paper>
  );
}

export function DocTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <TableContainer
      component={Paper}
      variant="outlined"
      sx={{ borderRadius: '12px', overflowX: 'auto' }}
    >
      <Table size="small" sx={{ minWidth: 560 }}>
        <TableHead>
          <TableRow>
            {headers.map((h) => (
              <TableCell key={h} sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                {h}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => (
                <TableCell
                  key={j}
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.7,
                    verticalAlign: 'top',
                    ...(j === 0 && { whiteSpace: 'nowrap' }),
                  }}
                >
                  <Inline text={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export type TocItem = { id: string; label: string };

export function Toc({ items }: { items: TocItem[] }) {
  return (
    <Paper
      variant="outlined"
      component="nav"
      aria-label="목차"
      sx={{
        p: 2.5,
        borderRadius: '12px',
        position: { lg: 'sticky' },
        top: { lg: 96 },
      }}
    >
      <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700 }}>
        목차
      </Typography>
      <Stack gap={0.5}>
        {items.map(({ id, label }) => (
          <Link
            key={id}
            href={`#${id}`}
            underline="none"
            sx={{
              color: 'text.secondary',
              fontSize: '0.925rem',
              py: 0.4,
              '&:hover': { color: 'primary.main' },
            }}
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById(id)
                ?.scrollIntoView({ behavior: 'smooth' });
              window.history.replaceState(null, '', `#${id}`);
            }}
          >
            {label}
          </Link>
        ))}
      </Stack>
    </Paper>
  );
}

/** 라이브 데모 영역 */
export function DemoBox({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: '4em',
        display: 'flex',
        alignItems: 'center',
        px: 2.5,
        py: 2,
        borderRadius: '12px',
        border: 1,
        borderStyle: 'dashed',
        borderColor: 'divider',
        bgcolor: (theme) =>
          theme.palette.mode === 'light' ? '#f8f9f7' : 'rgba(255,255,255,0.03)',
        fontSize: '1.0625rem',
        lineHeight: 1.6,
      }}
    >
      {children}
    </Box>
  );
}
