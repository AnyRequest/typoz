import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ColorModeContext } from '../../provider/ThemeProvider';
import { BASE_PATH, BRAND_NAME, VERSION } from '../../utils/global';

const menu = [
  {
    name: '홈',
    to: BASE_PATH,
  },
  {
    name: '가이드',
    to: `${BASE_PATH}document`,
  },
  {
    name: 'API',
    to: `${BASE_PATH}advanced`,
  },
];

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const isDark = theme.palette.mode === 'dark';

  return (
    <AppBar
      position="fixed"
      color="default"
      elevation={0}
      sx={{
        bgcolor: alpha(theme.palette.background.default, 0.82),
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: { xs: 60, sm: 64 } }}>
          <Stack
            direction="row"
            alignItems="center"
            gap={1}
            component={Link}
            to={BASE_PATH}
            sx={{ textDecoration: 'none' }}
          >
            <Avatar
              variant="square"
              src={`${BASE_PATH}logo/${
                isDark ? 'typoz-logo-w-fit.png' : 'typoz-logo-bw-fit.png'
              }`}
              sx={{ width: 32, height: 32 }}
              slotProps={{
                img: {
                  sx: {
                    objectFit: 'contain',
                  },
                },
              }}
            />
            <Typography
              component="span"
              sx={{
                fontSize: '1.125rem',
                fontWeight: 750,
                letterSpacing: '-0.02em',
                color: 'text.primary',
              }}
            >
              {BRAND_NAME}
            </Typography>
            <Chip
              variant="outlined"
              size="small"
              label={'v' + VERSION}
              sx={{
                height: 22,
                fontSize: 11,
                color: 'primary.main',
                borderColor: 'primary.main',
                '& .MuiChip-label': { px: 0.9 },
              }}
            />
          </Stack>
          <Box sx={{ flexGrow: 1 }} />
          <Stack direction="row" alignItems="center" gap={{ xs: 0.5, sm: 1 }}>
            {menu.map(({ name, to }) => {
              const active =
                to === BASE_PATH
                  ? location.pathname === BASE_PATH ||
                    location.pathname === BASE_PATH.replace(/\/$/, '')
                  : location.pathname.startsWith(to);
              return (
                <Button
                  key={name}
                  onClick={() => navigate(to)}
                  sx={{
                    px: { xs: 1.25, sm: 2 },
                    color: active ? 'primary.main' : 'text.secondary',
                    bgcolor: active
                      ? alpha(theme.palette.primary.main, 0.1)
                      : 'transparent',
                    '&:hover': {
                      color: 'text.primary',
                      bgcolor: alpha(theme.palette.text.primary, 0.05),
                    },
                  }}
                >
                  {name}
                </Button>
              );
            })}
            <Tooltip title={isDark ? '라이트 모드' : '다크 모드'}>
              <IconButton
                aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
                onClick={colorMode.toggleColorMode}
                sx={{ color: 'text.secondary', ml: 0.5 }}
              >
                {isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
