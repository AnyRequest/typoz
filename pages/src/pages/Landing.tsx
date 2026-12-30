import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Typoz from 'typoz';
import { Bullets, Code, DemoBox, Inline, P } from '../components/common/Doc';
import Playground from '../components/common/Playground';
import TypozRender from '../components/common/TypozRender';
import { BASE_PATH, VERSION } from '../utils/global';

function Feature({
  title,
  desc,
  demo,
  children,
}: {
  title: string;
  desc: string;
  demo: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Paper
      variant="outlined"
      component={Stack}
      gap={2}
      sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: '16px', height: '100%' }}
    >
      <Typography variant="h6" fontWeight={700}>
        {title}
      </Typography>
      <DemoBox>{demo}</DemoBox>
      <P>{desc}</P>
      <Stack gap={1.5}>{children}</Stack>
    </Paper>
  );
}

function UtilDemo() {
  const words = ['라면', '사과', '책', '학교'];
  const [word, setWord] = useState('라면');
  const result = useMemo(() => {
    const typoz = new Typoz();
    return {
      josa: typoz.util.josa(word, '과/와'),
      onset: typoz.util.searchByOnset(['라면', '사과', '라디오'], 'ㄹㅁ'),
    };
  }, [word]);
  return (
    <Stack gap={1.5}>
      <Stack direction="row" gap={1} flexWrap="wrap">
        {words.map((w) => (
          <Chip
            key={w}
            label={w}
            color={w === word ? 'primary' : 'default'}
            variant={w === word ? 'filled' : 'outlined'}
            onClick={() => setWord(w)}
          />
        ))}
      </Stack>
      <Typography>
        <Inline text={`josa('${word}', '과/와')`} /> → <strong>{result.josa}</strong>
      </Typography>
      <Typography color="text.secondary">
        <Inline text="searchByOnset(['라면', '사과', '라디오'], 'ㄹㅁ')" /> →{' '}
        {result.onset.join(', ')}
      </Typography>
    </Stack>
  );
}

export default function Landing() {
  const theme = useTheme();
  const navigate = useNavigate();
  const guide = `${BASE_PATH}document`;
  const api = `${BASE_PATH}advanced`;

  return (
    <Box component="main" sx={{ flexGrow: 1 }}>
      {/* 히어로 */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          pt: { xs: 8, md: 12 },
          pb: { xs: 8, md: 10 },
          px: { xs: 2, md: 4 },
          bgcolor: 'background.default',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(640px 320px at 18% 0%, ${alpha(
              theme.palette.primary.main,
              theme.palette.mode === 'light' ? 0.12 : 0.16,
            )}, transparent 70%)`,
            pointerEvents: 'none',
          },
        }}
      >
        <Container sx={{ position: 'relative' }}>
          <Stack gap={3} sx={{ maxWidth: 820 }}>
            <Box>
              <Chip
                variant="outlined"
                label={`v${VERSION} · 한글 타이핑 효과 라이브러리`}
                sx={{
                  color: 'primary.main',
                  borderColor: alpha(theme.palette.primary.main, 0.45),
                  bgcolor: alpha(theme.palette.primary.main, 0.07),
                }}
              />
            </Box>
            <Typography variant="h1" sx={{ minHeight: '2.3em' }}>
              <TypozRender
                id="hero-headline"
                words={['한글을, 한글답게 타이핑하세요.']}
                config={{ delay: 2.5, speed: { write: 1.5, erase: 5 } }}
              />
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              한글 자모가 조합되는 과정까지 재현하는 타이핑 효과 라이브러리
            </Typography>
            <Typography
              color="text.secondary"
              sx={{ fontSize: '1.125rem', lineHeight: 1.8, maxWidth: 680 }}
            >
              Typoz는 음소를 음절로 조합하고, 음절을 음소로 분해하면서, 한글을
              실제로 입력할 때 나타나는 자모 조합 과정을 그대로 보여줍니다.
            </Typography>
            <Box sx={{ maxWidth: 420 }}>
              <Code language="bash" code="npm install typoz" />
            </Box>
            <Stack direction="row" gap={1.5} flexWrap="wrap">
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate(guide)}
              >
                시작하기
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate(api)}
                sx={{ color: 'text.primary', borderColor: 'divider' }}
              >
                문서 보기
              </Button>
              <Button
                variant="text"
                size="large"
                href="https://github.com/AnyRequest/typoz"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* 왜 Typoz인가 */}
      <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 8, md: 10 } }}>
        <Container>
          <Stack gap={2.5} sx={{ maxWidth: 820 }}>
            <Typography variant="h3">왜 Typoz인가</Typography>
            <P>
              대부분의 타이핑 라이브러리는 완성된 글자를 한 자씩 보여줍니다.
              한글에서는 그게 실제 입력 경험과 다릅니다. 키보드로 "간"을 치면
              화면에는 이렇게 나타납니다.
            </P>
            <Stack direction="row" gap={1.5} alignItems="center" flexWrap="wrap">
              {['ㄱ', '가', '간'].map((step, i) => (
                <Stack key={step} direction="row" gap={1.5} alignItems="center">
                  {i > 0 && (
                    <Typography color="text.disabled" variant="h5">
                      →
                    </Typography>
                  )}
                  <Paper
                    variant="outlined"
                    sx={{
                      width: 72,
                      height: 72,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '12px',
                      fontSize: '2rem',
                      fontWeight: 700,
                      ...(i === 2 && {
                        borderColor: 'primary.main',
                        color: 'primary.main',
                      }),
                    }}
                  >
                    {step}
                  </Paper>
                </Stack>
              ))}
            </Stack>
            <P>
              Typoz는 이 조합 단계를 그대로 재현합니다. 지울 때도 마찬가지입니다.
              음절이 자모로 분해되며 지워지므로, 실제 타이핑과 같은 리듬을 만들
              수 있습니다.
            </P>
            <Bullets
              items={[
                '**자모 조합·분해**: 초성·중성·종성이 붙고 떨어지는 과정을 단계별로 렌더링합니다.',
                '**두 가지 사용 방식**: HTML에 클래스만 붙이면 자동 실행되거나, 빌더로 문장 흐름을 직접 설계할 수 있습니다.',
                '**세밀한 제어**: 속도, 대기 시간, 커서 스타일, 일시정지·재개까지 설정할 수 있습니다.',
                '**한글 유틸리티**: 초성 검색, 조사 자동 선택 같은 한글 처리 함수를 함께 제공합니다.',
              ]}
            />
          </Stack>
        </Container>
      </Box>

      {/* 기능 예시 */}
      <Box
        sx={{
          px: { xs: 2, md: 4 },
          py: { xs: 8, md: 10 },
          bgcolor: 'background.paper',
          borderTop: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container>
          <Typography variant="h3" sx={{ mb: 5 }}>
            기능 예시
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
              gap: 3,
            }}
          >
            <Feature
              title="1. 클래스 하나로 자동 타이핑"
              desc="HTML에 클래스만 붙이고 세 줄이면 끝납니다. 요소 안의 텍스트를 읽어 타이핑하고, 지우고, 반복합니다."
              demo={
                <TypozRender
                  id="feature-auto"
                  words={['클래스 하나로 타이핑 효과가 시작됩니다.']}
                />
              }
            >
              <Code
                language="html"
                code={'<div class="typoz">클래스 하나로 타이핑 효과가 시작됩니다.</div>'}
              />
              <Code
                code={`import Typoz from 'typoz';

const typoz = new Typoz();
typoz.initialize();
typoz.globalConfig(); // .typoz 요소를 찾아 자동 실행`}
              />
            </Feature>

            <Feature
              title="2. 빌더로 문장 흐름 설계하기"
              desc="쓰기, 쉬기, 지우기, 커서 이동을 체이닝으로 이어 붙여 원하는 흐름을 만들 수 있습니다."
              demo={
                <TypozRender
                  id="feature-builder"
                  builder
                  config={{ speed: { write: 1.5 } }}
                  processes={[
                    { action: 'write', value: '처음에는 이렇게 썼다가' },
                    { action: 'pause', value: 1 },
                    { action: 'erase', value: 3 },
                    { action: 'write', value: '다르게 이어갑니다.' },
                    { action: 'pause', value: 2 },
                    { action: 'allErase' },
                    { action: 'forever' },
                  ]}
                />
              }
            >
              <Code language="html" code={'<div id="hero"></div>'} />
              <Code
                code={`import Typoz from 'typoz';

const typoz = new Typoz();
typoz
  .createBuilder()
  .select('#hero')
  .config({ speed: { write: 1.5 } })
  .write('처음에는 이렇게 썼다가')
  .pause(1) // 1초 쉬기
  .erase(3) // 세 글자 지우기
  .write('다르게 이어갑니다.')
  .run();`}
              />
            </Feature>

            <Feature
              title="3. 지우기 모션과 함께 무한 반복"
              desc="히어로 문구처럼 계속 반복되어야 하는 곳에는 `forever()`를 씁니다. 지울 때도 자모 분해 과정이 그대로 보입니다."
              demo={
                <TypozRender
                  id="feature-forever"
                  builder
                  processes={[
                    {
                      action: 'write',
                      value: '지우기 모션과 함께 무한 반복합니다.',
                    },
                    { action: 'forever' },
                  ]}
                />
              }
            >
              <Code
                code={`const typoz = new Typoz();
typoz
  .createBuilder()
  .select('#hero')
  .config()
  .write('지우기 모션과 함께 무한 반복합니다.')
  .forever(); // 지우기 모션 없이 반복하려면 forever(true)`}
              />
            </Feature>

            <Feature
              title="4. 한글 유틸리티"
              desc="타이핑 효과와 함께, 초성 검색이나 조사 선택 같은 한글 처리 함수를 `typoz.util`로 사용할 수 있습니다."
              demo={<UtilDemo />}
            >
              <Code
                code={`const typoz = new Typoz();

typoz.util.josa('라면', '과/와'); // '라면과'
typoz.util.josa('사과', '과/와'); // '사과와'
typoz.util.searchByOnset(['라면', '사과', '라디오'], 'ㄹㅁ'); // ['라면']`}
              />
            </Feature>
          </Box>
        </Container>
      </Box>

      {/* 플레이그라운드 */}
      <Box id="playground" sx={{ px: { xs: 2, md: 4 }, py: { xs: 8, md: 10 }, scrollMarginTop: 80 }}>
        <Container>
          <Stack gap={2.5}>
            <Typography variant="h3">플레이그라운드</Typography>
            <P>
              직접 바꿔보세요. 아래 입력값을 조절하면 미리보기가 바로 바뀌고,
              그대로 복사해 쓸 수 있는 코드가 생성됩니다.
            </P>
            <Playground />
          </Stack>
        </Container>
      </Box>

      {/* 설치 */}
      <Box
        id="installation"
        sx={{
          px: { xs: 2, md: 4 },
          py: { xs: 8, md: 10 },
          bgcolor: 'background.paper',
          borderTop: 1,
          borderBottom: 1,
          borderColor: 'divider',
          scrollMarginTop: 80,
        }}
      >
        <Container>
          <Typography variant="h3" sx={{ mb: 5 }}>
            설치
          </Typography>
          <Stack direction={{ xs: 'column', md: 'row' }} gap={3} alignItems="stretch">
            <Paper variant="outlined" sx={{ flex: 1, p: { xs: 3, md: 3.5 }, borderRadius: '16px' }}>
              <Stack gap={2}>
                <Typography variant="h6" fontWeight={700}>
                  npm
                </Typography>
                <Code
                  language="bash"
                  code={`npm install typoz
# 또는
pnpm add typoz`}
                />
                <Code
                  code={`import Typoz from 'typoz';
// 또는 import { Typoz } from 'typoz';`}
                />
              </Stack>
            </Paper>
            <Paper variant="outlined" sx={{ flex: 1, p: { xs: 3, md: 3.5 }, borderRadius: '16px' }}>
              <Stack gap={2}>
                <Typography variant="h6" fontWeight={700}>
                  CDN
                </Typography>
                <P>빌드 도구 없이 HTML에 바로 넣을 수도 있습니다.</P>
                <Code
                  language="html"
                  code={`<script src="https://www.unpkg.com/typoz@${VERSION}/dist/umd/typoz.min.js"></script>
<script>
  const typoz = new Typoz();
  typoz.initialize();
  typoz.globalConfig();
</script>`}
                />
              </Stack>
            </Paper>
          </Stack>
        </Container>
      </Box>

      {/* 다음 단계 */}
      <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 8, md: 10 } }}>
        <Container>
          <Stack gap={2.5} sx={{ maxWidth: 820 }}>
            <Typography variant="h3">다음 단계</Typography>
            <Bullets
              items={[
                '**처음이라면** → 가이드: 시작하기 — 설치부터 첫 타이핑까지 30초',
                '**흐름을 직접 설계하고 싶다면** → 가이드: TypeBuilder',
                '**옵션을 전부 확인하고 싶다면** → API 레퍼런스',
              ]}
            />
            <Stack direction="row" gap={1.5} flexWrap="wrap">
              <Button variant="contained" onClick={() => navigate(guide)}>
                가이드 보기
              </Button>
              <Button
                variant="outlined"
                onClick={() => navigate(api)}
                sx={{ color: 'text.primary', borderColor: 'divider' }}
              >
                API 레퍼런스
              </Button>
              <Button
                variant="text"
                href="https://github.com/AnyRequest/typoz"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </Button>
              <Button
                variant="text"
                href="https://www.npmjs.com/package/typoz"
                target="_blank"
                rel="noreferrer"
              >
                npm
              </Button>
            </Stack>
            <Typography color="text.secondary" variant="body2">
              MIT 라이선스 · v{VERSION}
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
