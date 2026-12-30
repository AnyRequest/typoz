import {
  Box,
  FormControlLabel,
  Paper,
  Slider,
  Stack,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import Typoz from 'typoz';
import { Code, DemoBox, P } from './Doc';

const DEFAULTS = {
  write: 1,
  erase: 5,
  delay: 3,
  eraseMode: true,
  cursorColor: '#565656',
  cursorDir: 'vertical' as 'vertical' | 'horizontal',
  cursorSize: 1,
};

function fmt(n: number) {
  return Number.isInteger(n) ? String(n) : String(n);
}

export default function Playground() {
  const [text, setText] = useState('한글 자모가 조합되는 과정을 보세요.');
  const [write, setWrite] = useState(DEFAULTS.write);
  const [erase, setErase] = useState(DEFAULTS.erase);
  const [delay, setDelay] = useState(DEFAULTS.delay);
  const [eraseMode, setEraseMode] = useState(DEFAULTS.eraseMode);
  const [cursorColor, setCursorColor] = useState(DEFAULTS.cursorColor);
  const [cursorDir, setCursorDir] = useState(DEFAULTS.cursorDir);
  const [cursorSize, setCursorSize] = useState(DEFAULTS.cursorSize);
  const targetRef = useRef<HTMLDivElement>(null);

  const words = useMemo(
    () => text.split('\n').map((w) => w.trim()).filter(Boolean),
    [text],
  );

  useEffect(() => {
    if (words.length === 0 || !targetRef.current) return;
    const typoz = new Typoz();
    typoz.initialize();
    typoz.globalConfig({
      speed: { write, erase },
      delay,
      mode: { erase: eraseMode },
      style: {
        cursor: { color: cursorColor, dir: cursorDir, size: cursorSize },
      },
      nodes: [{ select: '#target', words }],
    });
    return () => {
      typoz.destroy();
      if (targetRef.current) targetRef.current.textContent = '';
    };
  }, [words, write, erase, delay, eraseMode, cursorColor, cursorDir, cursorSize]);

  const generatedCode = useMemo(() => {
    const options: string[] = [];
    const speed: string[] = [];
    if (write !== DEFAULTS.write) speed.push(`write: ${fmt(write)}`);
    if (erase !== DEFAULTS.erase) speed.push(`erase: ${fmt(erase)}`);
    if (speed.length) options.push(`  speed: { ${speed.join(', ')} },`);
    if (delay !== DEFAULTS.delay) options.push(`  delay: ${fmt(delay)},`);
    if (eraseMode !== DEFAULTS.eraseMode)
      options.push(`  mode: { erase: ${eraseMode} },`);
    const cursor: string[] = [];
    if (cursorColor !== DEFAULTS.cursorColor)
      cursor.push(`color: '${cursorColor}'`);
    if (cursorDir !== DEFAULTS.cursorDir) cursor.push(`dir: '${cursorDir}'`);
    if (cursorSize !== DEFAULTS.cursorSize)
      cursor.push(`size: ${fmt(cursorSize)}`);
    if (cursor.length)
      options.push(
        `  style: { cursor: { ${cursor.join(', ')} } },`,
      );
    const wordsCode = words
      .map((w) => `'${w.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`)
      .join(', ');
    return `import Typoz from 'typoz';

const typoz = new Typoz();
typoz.initialize();
typoz.globalConfig({
${options.join('\n')}${options.length ? '\n' : ''}  nodes: [
    {
      select: '#target',
      words: [${wordsCode}],
    },
  ],
});`;
  }, [words, write, erase, delay, eraseMode, cursorColor, cursorDir, cursorSize]);

  const sliderRow = (
    label: string,
    value: number,
    setValue: (v: number) => void,
    min: number,
    max: number,
    step: number,
    unit = '',
  ) => (
    <Box>
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="body2" fontWeight={600}>
          {label}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {fmt(value)}
          {unit}
        </Typography>
      </Stack>
      <Slider
        aria-label={label}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(_, v) => setValue(v as number)}
        size="small"
      />
    </Box>
  );

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: '16px' }}>
      <Stack gap={3}>
        <DemoBox>
          {words.length === 0 ? (
            <Typography color="text.secondary">
              문장을 비우면 미리보기가 멈춥니다. 한 줄 이상 입력해 주세요.
            </Typography>
          ) : (
            <div id="target" ref={targetRef} />
          )}
        </DemoBox>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          gap={4}
          alignItems="flex-start"
        >
          <Stack gap={2.5} sx={{ flex: 1, width: '100%', minWidth: 0 }}>
            <TextField
              label="문장 (줄을 나누면 문장 여러 개)"
              value={text}
              onChange={(e) => setText(e.target.value)}
              multiline
              minRows={2}
              fullWidth
            />
            {sliderRow('쓰기 속도 speed.write', write, setWrite, 0.5, 5, 0.5)}
            {sliderRow('지우기 속도 speed.erase', erase, setErase, 1, 10, 1)}
            {sliderRow('대기 시간 delay', delay, setDelay, 0, 5, 0.5, '초')}
          </Stack>
          <Stack gap={2.5} sx={{ flex: 1, width: '100%', minWidth: 0 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={eraseMode}
                  onChange={(e) => setEraseMode(e.target.checked)}
                />
              }
              label="지우기 모션 mode.erase"
            />
            <Stack direction="row" gap={2} alignItems="center">
              <Typography variant="body2" fontWeight={600}>
                커서 색상
              </Typography>
              <Box
                component="input"
                type="color"
                aria-label="커서 색상 style.cursor.color"
                value={cursorColor}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setCursorColor(e.target.value)
                }
                sx={{
                  width: 48,
                  height: 32,
                  p: 0,
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                  bgcolor: 'transparent',
                  cursor: 'pointer',
                }}
              />
              <Typography variant="body2" color="text.secondary">
                {cursorColor}
              </Typography>
            </Stack>
            <Stack direction="row" gap={2} alignItems="center">
              <Typography variant="body2" fontWeight={600}>
                커서 방향
              </Typography>
              <ToggleButtonGroup
                exclusive
                size="small"
                value={cursorDir}
                onChange={(_, v) => v && setCursorDir(v)}
                aria-label="커서 방향 style.cursor.dir"
              >
                <ToggleButton value="vertical">세로</ToggleButton>
                <ToggleButton value="horizontal">가로</ToggleButton>
              </ToggleButtonGroup>
            </Stack>
            {sliderRow(
              '커서 크기 style.cursor.size',
              cursorSize,
              setCursorSize,
              0.5,
              2,
              0.1,
            )}
          </Stack>
        </Stack>

        <P>
          속도는 숫자가 클수록 빠릅니다. 기본값은 쓰기 1, 지우기 5입니다.
          생성된 코드는 그대로 붙여넣어 사용할 수 있습니다. 더 자세한 설정은
          API 레퍼런스를 참고하세요.
        </P>
        <Code language="javascript" code={generatedCode} />
        <Code language="html" code={'<div id="target"></div>'} />
      </Stack>
    </Paper>
  );
}
