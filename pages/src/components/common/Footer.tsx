import GitHubIcon from '@mui/icons-material/GitHub';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import { Box, Button, Container, Stack, Typography, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import { BASE_PATH, BRAND_NAME, COPYRIGHT, VERSION } from '../../utils/global';

function Footer() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const menu = [
    {
      name: 'GitHub',
      to: 'https://github.com/AnyRequest/typoz/tree/main',
      icon: <GitHubIcon fontSize="small" />,
    },
    {
      name: 'npm',
      to: 'https://www.npmjs.com/package/typoz?activeTab=readme',
      icon: (
        <Box
          component="svg"
          role="img"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          width={18}
          height={18}
          sx={{ fill: 'currentColor' }}
        >
          <title>npm</title>
          <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" />
        </Box>
      ),
    },
    {
      name: 'Update',
      to: 'https://github.com/AnyRequest/typoz/blob/main/UPDATE.md',
      icon: <HistoryOutlinedIcon fontSize="small" />,
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.default',
      }}
    >
      <Container sx={{ py: 4 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          gap={2}
        >
          <Stack direction="row" alignItems="center" gap={1.25}>
            <Box
              component="img"
              src={`${BASE_PATH}logo/${
                isDark ? 'typoz-logo-w-fit.png' : 'typoz-logo-bw-fit.png'
              }`}
              alt=""
              sx={{ width: 26, height: 26, objectFit: 'contain' }}
            />
            <Box>
              <Typography
                sx={{ fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.3 }}
              >
                {BRAND_NAME}
                <Typography
                  component="span"
                  variant="body2"
                  color="text.secondary"
                  sx={{ ml: 1, fontWeight: 500 }}
                >
                  v{VERSION}
                </Typography>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                © {COPYRIGHT}. {BRAND_NAME}. All rights reserved.
              </Typography>
            </Box>
          </Stack>
          <Box sx={{ flexGrow: 1 }} />
          <Stack direction="row" gap={0.5}>
            {menu.map(({ name, to, icon }) => (
              <Button
                key={name}
                component={Link}
                to={to}
                target="_blank"
                rel="noreferrer"
                size="small"
                startIcon={icon}
                sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
              >
                {name}
              </Button>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default Footer;
