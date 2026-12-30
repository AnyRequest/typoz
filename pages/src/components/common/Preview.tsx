import { Box, Paper, Stack, Typography } from '@mui/material';
import CodeBlock from './CodeBlock';
import { ReactElement } from 'react';

type PreviewProps = {
  title: string;
  desc: string;
  typozId?: string;
  typozClass?: string;
  lang: string;
  code: string;
  addCodes?: ReactElement | ReactElement[];
};

function Preview({
  title,
  desc,
  typozId,
  typozClass,
  lang,
  code,
  addCodes,
}: PreviewProps) {
  return (
    <Paper
      variant="outlined"
      component={Stack}
      gap={2}
      sx={{
        p: { xs: 2.5, sm: 3.5 },
        borderRadius: '16px',
      }}
    >
      <Typography fontWeight={700} variant="h6">
        {title}
      </Typography>
      <Box
        {...(typozId && { id: typozId })}
        {...(typozClass && { className: typozClass })}
        sx={{
          minHeight: '3.5em',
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
        {desc}
      </Box>
      <Stack gap={1} sx={{ flex: 1, '& > *': { my: '0 !important' } }}>
        {addCodes}
        <CodeBlock language={lang} code={code.trim()} />
      </Stack>
    </Paper>
  );
}

export default Preview;
