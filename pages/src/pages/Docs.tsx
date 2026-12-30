import { Box, Container, Stack, Typography } from '@mui/material';
import {
  Bullets,
  Callout,
  Code,
  DemoBox,
  DocTable,
  P,
  Section,
  Sub,
  Toc,
} from '../components/common/Doc';
import TypozRender from '../components/common/TypozRender';
import { VERSION } from '../utils/global';

const toc = [
  { id: 'start', label: '시작하기' },
  { id: 'which', label: '어떤 방식을 쓸까' },
  { id: 'basic', label: '기본 사용법' },
  { id: 'builder', label: 'TypeBuilder' },
  { id: 'config', label: '설정하기' },
  { id: 'react', label: 'React에서 쓰기' },
  { id: 'faq', label: '자주 묻는 질문' },
];

const CDN = `https://www.unpkg.com/typoz@${VERSION}/dist/umd/typoz.min.js`;

function Docs() {
  return (
    <Box sx={{ bgcolor: 'background.default', py: { xs: 6, md: 9 }, px: { xs: 2, md: 4 } }}>
      <Container>
        <Stack direction={{ xs: 'column', lg: 'row' }} gap={5} alignItems="flex-start">
          <Box sx={{ width: { xs: '100%', lg: 220 }, flexShrink: 0 }}>
            <Toc items={toc} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0, maxWidth: 860 }}>
            <Typography variant="h2" sx={{ mb: 2 }}>
              가이드
            </Typography>
            <P>
              {`Typoz는 한글 자모가 조합되는 과정까지 재현하는 타이핑 효과 라이브러리입니다. 이 가이드는 설치부터 첫 타이핑, 상황에 맞는 사용 방식 선택, 세부 설정까지 순서대로 안내합니다. (기준 버전 v${VERSION})`}
            </P>
            <Box sx={{ height: 40 }} />

            <Section id="start" title="시작하기">
              <Sub title="설치">
                <Code language="bash" code={'npm install typoz\n# 또는\npnpm add typoz'} />
                <P>빌드 도구 없이 CDN으로 바로 쓸 수도 있습니다.</P>
                <Code language="html" code={`<script src="${CDN}"></script>`} />
              </Sub>
              <Sub title="30초 최소 예제 (npm)">
                <DemoBox>
                  <TypozRender id="guide-start" words={['안녕하세요, Typoz입니다.']} />
                </DemoBox>
                <Code language="html" code={'<div class="typoz">안녕하세요, Typoz입니다.</div>'} />
                <Code
                  code={`import Typoz from 'typoz';

const typoz = new Typoz();
typoz.initialize(); // 항상 먼저 호출합니다
typoz.globalConfig(); // .typoz 요소를 찾아 자동 실행`}
                />
                <P>
                  이게 전부입니다. `typoz` 클래스가 붙은 요소의 텍스트를 읽어,
                  자모가 조합되는 과정까지 보여주며 타이핑하고, 잠시 뒤 지우고,
                  반복합니다.
                </P>
              </Sub>
              <Sub title="30초 최소 예제 (CDN)">
                <Code
                  language="html"
                  code={`<div class="typoz">안녕하세요, Typoz입니다.</div>

<script src="${CDN}"></script>
<script>
  const typoz = new Typoz();
  typoz.initialize();
  typoz.globalConfig();
</script>`}
                />
                <P>CDN으로 불러오면 전역 `Typoz` 클래스를 바로 사용할 수 있습니다.</P>
                <Callout>
                  `initialize()`는 `globalConfig()`나 `render()`보다 먼저
                  호출해야 합니다. 설정을 초기화하는 단계라, 건너뛰면 오류가
                  발생합니다.
                </Callout>
              </Sub>
            </Section>

            <Section id="which" title="어떤 방식을 쓸까">
              <P>Typoz에는 두 가지 사용 방식이 있습니다.</P>
              <DocTable
                headers={['', 'TypeNode (자동 렌더링)', 'TypeBuilder (빌더)']}
                rows={[
                  ['시작 방법', 'HTML에 클래스·텍스트를 두고 `globalConfig()`', '`createBuilder()`로 흐름을 체이닝'],
                  ['문장', '요소 안의 텍스트, 또는 `nodes`로 추가한 문장 목록', '`write()`로 이어 붙인 흐름'],
                  ['반복', '기본으로 무한 반복 (쓰기 → 대기 → 지우기)', '`run()`은 한 번, `forever()`는 무한 반복'],
                  ['중간 제어', '일시정지·재개', '쓰기/지우기/쉬기/커서 이동을 단계별로 설계'],
                  ['이런 곳에', '히어로 문구, 배너처럼 정해진 문장을 반복할 때', '문장을 고쳐 쓰거나, 중간에 쉬는 등 연출이 필요할 때'],
                ]}
              />
              <P>
                정해진 문장을 반복만 하면 TypeNode로 충분합니다. 타이핑 과정
                자체를 연출하고 싶으면 TypeBuilder를 쓰세요.
              </P>
            </Section>

            <Section id="basic" title="기본 사용법">
              <Sub title="자동 렌더링">
                <DemoBox>
                  <Stack gap={1}>
                    <TypozRender id="guide-auto-1" words={['첫 번째 문장입니다.']} />
                    <TypozRender id="guide-auto-2" words={['두 번째 문장입니다.']} />
                  </Stack>
                </DemoBox>
                <P>
                  기본값에서는 `globalConfig()`를 호출하는 순간 `.typoz`
                  클래스를 가진 모든 요소를 찾아 실행합니다.
                </P>
                <Code
                  language="html"
                  code={'<div class="typoz">첫 번째 문장입니다.</div>\n<div class="typoz">두 번째 문장입니다.</div>'}
                />
                <Code
                  code={`const typoz = new Typoz();
typoz.initialize();
typoz.globalConfig();`}
                />
                <P>
                  탐색할 선택자는 `querySelector` 옵션으로 바꿀 수 있습니다.
                  문자열 하나 또는 배열을 받습니다.
                </P>
                <Code code={"typoz.globalConfig({\n  querySelector: ['.typing', '#headline'],\n});"} />
              </Sub>
              <Sub title="수동 렌더링">
                <P>
                  원하는 시점에 시작하고 싶으면 `autoRender: false`로 두고,
                  준비됐을 때 `render()`를 호출합니다.
                </P>
                <Code
                  code={`const typoz = new Typoz();
typoz.initialize();
typoz.globalConfig({
  autoRender: false,
});

// 버튼 클릭, 스크롤 도달 등 원하는 시점에
typoz.render();`}
                />
                <P>
                  특정 요소만 골라 렌더링할 수도 있습니다. 요소 배열이나
                  `NodeList`를 넘기세요.
                </P>
                <Code
                  code={`const targets = document.querySelectorAll('.test');
typoz.render(targets);

// 요소 하나만 넘길 때는 배열로 감쌉니다
const target = document.querySelector('.test');
typoz.render([target]);`}
                />
              </Sub>
              <Sub title="요소 지정해서 문장 추가하기 (nodes)">
                <P>
                  HTML에 텍스트를 두지 않고, 코드에서 대상 요소와 문장을 지정할
                  수 있습니다. 문장을 여러 개 넣으면 순서대로 반복합니다. 요소에
                  원래 텍스트가 있으면 그 문장도 함께 반복 목록에 들어갑니다.
                </P>
                <DemoBox>
                  <TypozRender
                    id="guide-nodes"
                    words={['첫 번째 문장입니다.', '두 번째 문장입니다.']}
                    config={{ speed: { write: 2 } }}
                  />
                </DemoBox>
                <Code language="html" code={'<div id="target1"></div>'} />
                <Code
                  code={`const typoz = new Typoz();
typoz.initialize();
typoz.globalConfig({
  speed: { write: 1 }, // 전체 기본 속도
  nodes: [
    {
      select: '#target1',
      words: ['첫 번째 문장입니다.', '두 번째 문장입니다.'],
      config: {
        speed: { write: 2 }, // 이 요소만 더 빠르게
      },
    },
  ],
});`}
                />
                <P>
                  `nodes[].config`에 적은 설정은 그 요소에만 적용되고, 적지 않은
                  항목은 전역 설정을 따릅니다.
                </P>
              </Sub>
            </Section>

            <Section id="builder" title="TypeBuilder">
              <P>
                빌더는 쓰기, 쉬기, 지우기, 커서 이동을 순서대로 쌓아 하나의
                흐름으로 실행합니다. `select()`로 대상을 정하고, `config()`로
                설정을 적용한 뒤, 동작을 체이닝하고 `run()` 또는 `forever()`로
                실행하세요.
              </P>
              <Sub title="문장 쓰기">
                <DemoBox>
                  <TypozRender
                    id="guide-builder-write"
                    builder
                    processes={[
                      { action: 'write', value: '빌더로 쓰는 문장입니다.' },
                      { action: 'pause', value: 2 },
                      { action: 'allErase' },
                      { action: 'forever' },
                    ]}
                  />
                </DemoBox>
                <Code language="html" code={'<div id="hero"></div>'} />
                <Code
                  code={`const typoz = new Typoz();
typoz
  .createBuilder()
  .select('#hero')
  .config() // 설정을 바꾸지 않아도 한 번은 호출합니다
  .write('빌더로 쓰는 문장입니다.')
  .run(); // 한 번만 실행하고 멈춤`}
                />
                <P>
                  `write()`는 여러 번 나눠 호출할 수 있고, 한글·영문·숫자·공백을
                  모두 쓸 수 있습니다. 특정 구간만 속도를 바꾸려면 두 번째
                  인자로 속도를 넘기세요.
                </P>
                <Code
                  code={`typoz
  .createBuilder()
  .select('#hero')
  .config()
  .write('천천히 쓰다가 ')
  .write('빠르게!', 3) // 이 구간만 속도 3
  .run();`}
                />
              </Sub>
              <Sub title="쉬기와 지우기">
                <P>
                  `pause(초)`는 흐름 중간에 쉬고, `erase(개수)`는 커서 앞 글자를
                  지웁니다. 개수를 생략하면 한 글자만 지웁니다. 전부 지우려면
                  `allErase()`를 쓰세요.
                </P>
                <DemoBox>
                  <TypozRender
                    id="guide-builder-erase"
                    builder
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
                </DemoBox>
                <Code
                  code={`typoz
  .createBuilder()
  .select('#hero')
  .config()
  .write('처음에는 이렇게 썼다가')
  .pause(1) // 1초 쉬기
  .erase(3) // 세 글자 지우기
  .write('다르게 이어갑니다.')
  .run();`}
                />
              </Sub>
              <Sub title="커서 이동해서 고쳐 쓰기">
                <P>
                  `move(칸수)`로 커서를 옮긴 뒤 쓰면 중간에 글자를 끼워 넣을 수
                  있습니다. 음수는 왼쪽, 양수는 오른쪽입니다.
                </P>
                <Code
                  code={`typoz
  .createBuilder()
  .select('#hero')
  .config()
  .write('타이핑 효과')
  .move(-2) // "효과" 앞으로 이동
  .write('한글 ') // "타이핑 한글 효과"
  .run();`}
                />
              </Sub>
              <Sub title="무한 반복">
                <P>
                  `forever()`는 흐름을 실행한 뒤 지우기 모션과 함께 처음부터
                  반복합니다. 지우기 모션 없이 바로 다시 시작하려면
                  `forever(true)`를 쓰세요.
                </P>
                <DemoBox>
                  <Stack gap={1}>
                    <TypozRender
                      id="guide-forever-erase"
                      builder
                      processes={[
                        { action: 'write', value: '지우기 모션과 함께 무한 반복합니다.' },
                        { action: 'forever' },
                      ]}
                    />
                    <TypozRender
                      id="guide-forever-skip"
                      builder
                      processes={[
                        { action: 'write', value: '지우기 모션 없이 무한 반복합니다.' },
                        { action: 'forever', value: true },
                      ]}
                    />
                  </Stack>
                </DemoBox>
                <Code
                  code={`// 지우기 모션 포함
typoz
  .createBuilder()
  .select('#hero')
  .config()
  .write('지우기 모션과 함께 무한 반복합니다.')
  .forever();

// 지우기 모션 없이 반복
typoz
  .createBuilder()
  .select('#hero')
  .config()
  .write('지우기 모션 없이 무한 반복합니다.')
  .forever(true);`}
                />
                <P>반복 사이의 대기 시간은 `delay` 옵션(기본 3초)으로 조절합니다.</P>
              </Sub>
              <Sub title="일시정지와 재개">
                <P>
                  실행 중인 타이핑은 멈추고 다시 이어갈 수 있습니다. 빌더
                  인스턴스를 변수에 담아 두세요.
                </P>
                <Code
                  code={`const builder = typoz
  .createBuilder()
  .select('#hero')
  .config()
  .write('일시정지할 수 있는 문장입니다.')
  .forever();

pauseButton.addEventListener('click', () => builder.pauseRender());
resumeButton.addEventListener('click', () => builder.resumeRender());`}
                />
                <P>
                  `typoz.pause()`와 `typoz.resume()`을 쓰면 등록된 모든 노드와
                  빌더를 한 번에 멈추고 재개할 수 있습니다.
                </P>
              </Sub>
            </Section>

            <Section id="config" title="설정하기">
              <P>
                설정은 `globalConfig()`(전역), `nodes[].config`(요소별), 빌더의
                `config()`(빌더별)에 같은 형식으로 넘깁니다. 바꾸고 싶은 항목만
                적으면 나머지는 기본값을 유지합니다. 전체 옵션 표는 API
                레퍼런스를 참고하세요.
              </P>
              <Sub title="속도">
                <P>
                  `speed.write`와 `speed.erase`는 숫자가 클수록 빠릅니다.
                  기본값은 쓰기 `1`, 지우기 `5`입니다. 쓰기 속도 1은 한 단계당
                  약 100ms입니다.
                </P>
                <Code
                  code={`typoz.globalConfig({
  speed: { write: 2, erase: 8 },
  delay: 2, // 다 쓴 뒤, 지운 뒤 2초 대기 (기본 3초)
});`}
                />
                <P>0 이하의 값이나 숫자가 아닌 값은 무시되고 기본값이 유지됩니다.</P>
              </Sub>
              <Sub title="지우기 모션 끄기">
                <P>문장을 지우지 않고 다음 문장으로 넘어가려면 `mode.erase`를 끄세요.</P>
                <Code code={'typoz.globalConfig({\n  mode: { erase: false },\n});'} />
              </Sub>
              <Sub title="커서">
                <P>커서 색상, 방향, 크기, 글자와의 거리를 조절할 수 있습니다.</P>
                <DemoBox>
                  <Stack gap={1}>
                    <TypozRender
                      id="guide-cursor-1"
                      words={['초록색 세로 커서입니다.']}
                      config={{ style: { cursor: { color: '#0e7a5f', dir: 'vertical' } } }}
                    />
                    <TypozRender
                      id="guide-cursor-2"
                      words={['가로 커서입니다.']}
                      config={{ style: { cursor: { color: '#b54708', dir: 'horizontal' } } }}
                    />
                  </Stack>
                </DemoBox>
                <Code
                  code={`typoz.globalConfig({
  style: {
    cursor: {
      color: '#0e7a5f', // 커서 색상
      dir: 'vertical', // 'vertical' 또는 'horizontal'
      size: 1, // 커서 크기 배율
      distance: 0.1, // 글자와 커서 사이 거리
    },
  },
});`}
                />
              </Sub>
              <Sub title="전역 설정과 개별 설정의 우선순위">
                <P>
                  {'적용 순서는 **개별 설정 > 전역 설정 > 기본값**입니다. 전역으로 속도를 정해 두고, 특정 요소만 다르게 주는 식으로 조합하세요.'}
                </P>
                <Code
                  code={`typoz.globalConfig({
  speed: { write: 1 }, // 전체 기본
  nodes: [
    {
      select: '#fast',
      words: ['이 요소만 빠르게'],
      config: { speed: { write: 3 } }, // 개별 설정이 우선
    },
  ],
});`}
                />
                <P>빌더의 `config()`는 전역 설정과 별개로, 그 빌더에만 적용됩니다.</P>
              </Sub>
            </Section>

            <Section id="react" title="React에서 쓰기">
              <P>
                `useRef`로 대상 요소를 잡고, `useEffect`에서 실행한 뒤,
                언마운트 시 `destroy()`로 정리합니다.
              </P>
              <Code
                language="tsx"
                code={`import { useEffect, useRef } from 'react';
import Typoz from 'typoz';

export function TypingHeadline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const typoz = new Typoz();
    typoz.initialize();
    typoz.globalConfig({
      nodes: [
        {
          select: '#headline',
          words: ['한글 자모가 조합되는 과정을 보세요.'],
        },
      ],
    });

    return () => {
      typoz.destroy(); // 언마운트 시 타이머와 스타일 정리
    };
  }, []);

  return <div id="headline" ref={ref} />;
}`}
              />
              <P>주의할 점:</P>
              <Bullets
                items={[
                  '`destroy()`를 호출하지 않으면 컴포넌트가 사라진 뒤에도 타이머가 남습니다. cleanup에서 꼭 정리하세요.',
                  '개발 모드의 StrictMode에서는 effect가 두 번 실행될 수 있습니다. 위처럼 cleanup에서 `destroy()`하면 두 번째 실행이 깨끗한 상태에서 시작합니다.',
                  '같은 요소에 `render()`를 중복 호출하면 타이핑이 겹쳐 실행될 수 있습니다. 다시 시작하려면 `destroy()` 후 `initialize()`부터 다시 호출하세요.',
                ]}
              />
              <P>빌더 방식도 같은 패턴입니다.</P>
              <Code
                language="tsx"
                code={`useEffect(() => {
  const typoz = new Typoz();
  typoz
    .createBuilder()
    .select('#headline')
    .config()
    .write('빌더로 쓰는 헤드라인입니다.')
    .forever();

  return () => typoz.destroy();
}, []);`}
              />
            </Section>

            <Section id="faq" title="자주 묻는 질문">
              <Sub title="타이핑이 시작되지 않아요">
                <Bullets
                  items={[
                    '`initialize()`를 `globalConfig()`보다 먼저 호출했는지 확인하세요.',
                    '대상 요소가 스크립트 실행 시점에 DOM에 있는지 확인하세요. 스크립트를 `</body>` 직전에 두거나, DOM 준비 후 실행하세요.',
                    '자동 렌더링은 기본으로 `.typoz` 클래스를 찾습니다. 다른 선택자를 쓴다면 `querySelector` 옵션을 지정하세요.',
                    '`nodes`의 `select`가 실제 요소와 일치하는지 확인하세요. 찾지 못하면 콘솔에 오류가 출력됩니다.',
                  ]}
                />
              </Sub>
              <Sub title="같은 문장이 겹쳐서 타이핑돼요">
                <P>
                  `render()`나 `globalConfig()`를 같은 요소에 두 번 이상 호출하면
                  타이핑이 중복 등록될 수 있습니다. 다시 시작할 때는 `destroy()`로
                  정리한 뒤 `initialize()`부터 다시 호출하세요. React에서는 effect
                  cleanup에서 `destroy()`하는 패턴을 권장합니다.
                </P>
              </Sub>
              <Sub title="한 번만 타이핑하고 멈추고 싶어요">
                <P>
                  자동 렌더링(TypeNode)은 기본으로 무한 반복합니다. 한 번만
                  실행하려면 빌더의 `run()`을 쓰세요.
                </P>
                <Code code={"typoz.createBuilder().select('#hero').config().write('한 번만 씁니다.').run();"} />
              </Sub>
              <Sub title="겹받침·겹모음의 중간 단계가 안 보여요">
                <P>
                  현재 버전에서는 겹받침과 겹모음의 중간 조합 단계가 생략됩니다.
                  예를 들어 "값"은 `ㄱ → 가 → 값`으로 표시되고, 중간 단계인 "갑"은
                  나타나지 않습니다. 중간 단계까지 재현하는 개선은 다음 버전에
                  예정되어 있습니다.
                </P>
              </Sub>
              <Sub title='"ㅋㅋㅋ" 같은 단독 자모가 제대로 안 나와요'>
                <P>
                  현재 버전에서는 완성형 음절이 아닌 단독 자모(ㅋ, ㅏ 등)의
                  타이핑 처리가 완전하지 않습니다. 단독 자모가 많은 문장은
                  피하거나, 완성형 문장으로 바꿔 사용해 주세요. 이 부분도 다음
                  버전에서 개선 예정입니다.
                </P>
              </Sub>
              <Sub title="`mode.realTyping`을 켰는데 변화가 없어요">
                <P>
                  `realTyping`은 옵션 자리만 있고 현재 버전에서는 동작이 구현되어
                  있지 않습니다. 켜도 속도 변화는 없습니다.
                </P>
              </Sub>
              <Sub title="접근성은 어떻게 챙기나요">
                <P>
                  타이핑 애니메이션은 화면 읽기 도구 사용자에게 중간 상태가
                  반복해서 읽힐 수 있습니다. 중요한 문구는 애니메이션과 별도로
                  읽을 수 있게 두는 것을 권장합니다.
                </P>
                <Code
                  language="html"
                  code={'<div class="typoz" aria-label="안녕하세요, Typoz입니다.">\n  안녕하세요, Typoz입니다.\n</div>'}
                />
                <P>
                  또한 `prefers-reduced-motion` 환경에서는 애니메이션을 끄고
                  완성된 문장을 바로 보여주는 처리를 권장합니다. 현재 버전에는 이
                  처리가 내장되어 있지 않으므로, 필요하면 실행 전에 직접 확인해
                  주세요.
                </P>
                <Code
                  code={`const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  const typoz = new Typoz();
  typoz.initialize();
  typoz.globalConfig();
}
// reduceMotion이면 HTML에 적힌 완성 문장이 그대로 보입니다.`}
                />
              </Sub>
              <Sub title="텍스트에 HTML 태그를 넣을 수 있나요">
                <P>
                  {'타이핑 텍스트는 HTML이 아니라 일반 텍스트로 렌더링됩니다. `<b>굵게</b>`라고 적으면 태그가 해석되지 않고 글자 그대로 타이핑됩니다. 강조가 필요하면 요소 자체에 CSS를 적용하세요.'}
                </P>
              </Sub>
            </Section>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

export default Docs;
