import CheckIcon from '@mui/icons-material/Check';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Box,
  IconButton,
  Stack,
  SxProps,
  Theme,
  Tooltip,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';

import Prism from 'prismjs';

type CodeBlockProps = {
  filename?: string;
  language: string;
  code: string;
  folding?: boolean;
  sx?: SxProps<Theme>;
};

function CodeBlock({
  filename,
  language = 'javascript',
  code,
  folding = false,
  sx = {},
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [toggleFolding, setToggleFolding] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, [code, language]);

  function handleToggleFolding() {
    setToggleFolding(!toggleFolding);
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <Box
      sx={{
        overflow: 'hidden',
        my: 2,
        borderRadius: '12px',
        border: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        bgcolor: '#0d1117',
        boxShadow: '0 12px 32px rgba(16, 24, 40, 0.14)',
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          color: '#98a2b3',
          bgcolor: 'rgba(255, 255, 255, 0.04)',
          borderBottom: 1,
          borderColor: 'rgba(255, 255, 255, 0.08)',
          pl: 2,
          pr: 1,
          py: 0.75,
          minHeight: 42,
        }}
      >
        <Stack direction="row" alignItems="center" gap={1.25} sx={{ minWidth: 0 }}>
          <Stack direction="row" gap={0.75} aria-hidden>
            {['#ff5f57', '#febc2e', '#28c840'].map((color) => (
              <Box
                key={color}
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  bgcolor: color,
                  opacity: 0.85,
                }}
              />
            ))}
          </Stack>
          <Typography
            variant="body2"
            noWrap
            sx={{
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
              fontSize: '0.8125rem',
              textTransform: filename ? 'unset' : 'uppercase',
              letterSpacing: filename ? 0 : '0.06em',
            }}
          >
            {filename || language}
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center">
          {folding && (
            <Tooltip title={toggleFolding ? '접기' : '열기'} placement="top">
              <IconButton
                size="small"
                aria-label={toggleFolding ? '코드 접기' : '코드 열기'}
                onClick={handleToggleFolding}
                sx={{ color: '#98a2b3', '&:hover': { color: '#f2f4f7' } }}
              >
                {toggleFolding ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </IconButton>
            </Tooltip>
          )}
          <Tooltip title={copied ? 'Copied!' : 'Copy'} placement="top">
            <IconButton
              size="small"
              aria-label="코드 복사"
              onClick={copyToClipboard}
              sx={{
                color: copied ? '#2fbf9b' : '#98a2b3',
                '&:hover': { color: copied ? '#2fbf9b' : '#f2f4f7' },
              }}
            >
              {copied ? (
                <CheckIcon fontSize="small" />
              ) : (
                <ContentCopyOutlinedIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      <Box
        sx={{
          ...(folding && {
            pre: {
              transition: 'max-height 200ms ease-in-out',
              ...(!toggleFolding
                ? {
                    filter: 'blur(2px)',
                    maxHeight: '50px',
                  }
                : {
                    maxHeight: '100vh',
                  }),
            },
          }),
        }}
      >
        <Box
          component="pre"
          sx={{
            m: '0 !important',
            p: '20px 22px !important',
            bgcolor: 'transparent !important',
            fontSize: '0.875rem',
            lineHeight: 1.75,
            overflowX: 'auto',
            '&::-webkit-scrollbar': { width: 8, height: 8 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: '16px',
              backgroundColor: 'rgba(255, 255, 255, 0.16)',
            },
            ...sx,
          }}
        >
          <Box
            component="code"
            className={`language-${language}`}
            sx={{
              bgcolor: 'transparent !important',
              textShadow: 'none !important',
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
            }}
          >
            {code.trim()}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default CodeBlock;
