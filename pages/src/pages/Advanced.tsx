import { Box, Container, Stack, Typography } from '@mui/material';
import {
  Code,
  DocTable,
  P,
  Section,
  Sub,
  Toc,
} from '../components/common/Doc';
import { VERSION } from '../utils/global';

const toc = [
  { id: 'typoz-class', label: 'Typoz 클래스' },
  { id: 'typebuilder', label: 'TypeBuilder' },
  { id: 'options', label: '옵션' },
  { id: 'util', label: 'Util' },
  { id: 'exports', label: '그 밖의 내보내기' },
];

function Advanced() {
  return (
    <Box sx={{ bgcolor: 'background.default', py: { xs: 6, md: 9 }, px: { xs: 2, md: 4 } }}>
      <Container>
        <Stack direction={{ xs: 'column', lg: 'row' }} gap={5} alignItems="flex-start">
          <Box sx={{ width: { xs: '100%', lg: 220 }, flexShrink: 0 }}>
            <Toc items={toc} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0, maxWidth: 860 }}>
            <Typography variant="h2" sx={{ mb: 2 }}>
              API 레퍼런스
            </Typography>
            <P>{`기준 버전 v${VERSION}`}</P>
            <Box sx={{ height: 16 }} />
            <Code
              code={`import Typoz from 'typoz';
// 또는 import { Typoz, Util, Parser, KoreanParser } from 'typoz';`}
            />
            <Box sx={{ height: 40 }} />

            <Section id="typoz-class" title="Typoz 클래스">
              <Code
                code={`const typoz = new Typoz();
typoz.initialize();
typoz.globalConfig();`}
              />
              <Sub title="메서드">
                <DocTable
                  headers={['메서드', '설명']}
                  rows={[
                    ['`Typoz.version()`', '현재 라이브러리 버전을 반환합니다. (정적 메서드)'],
                    ['`initialize()`', '설정을 기본값으로 초기화합니다. `globalConfig()`·`render()`보다 먼저 호출해야 합니다.'],
                    ['`globalConfig(config?)`', '전역 설정을 적용합니다. `autoRender`가 켜져 있으면(기본값) 곧바로 렌더링을 시작합니다. 인자를 생략하면 기본 설정으로 실행합니다.'],
                    ['`render()`', '설정된 선택자와 `nodes`의 요소를 렌더링합니다. `autoRender: false`일 때 원하는 시점에 호출합니다.'],
                    ['`render(elements)`', '넘긴 요소 배열 또는 `NodeList`를 추가로 렌더링합니다.'],
                    ['`createBuilder()`', '새 TypeBuilder를 만들어 반환합니다.'],
                    ['`pause()`', '등록된 모든 노드와 빌더의 타이핑을 일시정지합니다.'],
                    ['`pause(name)`', '이름이 일치하는 노드·빌더만 일시정지합니다. 이름은 요소의 `typoz-name`(노드) 또는 `typoz-node-builder-name`(빌더) 속성에서 확인할 수 있습니다.'],
                    ['`resume()`', '일시정지한 모든 노드와 빌더를 재개합니다.'],
                    ['`resume(name)`', '이름이 일치하는 노드·빌더만 재개합니다.'],
                    ['`destroy()`', '모든 노드와 빌더를 정지·제거하고 주입된 스타일을 지웁니다. 다시 시작하려면 `initialize()`부터 다시 호출하세요.'],
                    ['`convert(sentence)`', '문장을 타이핑 단계 배열(`string[][]`)로 분해해 반환합니다.'],
                    ['`bulkConvert(sentences)`', '문장 배열을 분해해 `string[][][]`로 반환합니다.'],
                    ['`node()`', '**deprecated** (v0.1.0부터). `createBuilder()`를 사용하세요.'],
                  ]}
                />
              </Sub>
              <Sub title="속성">
                <DocTable
                  headers={['속성', '설명']}
                  rows={[
                    ['`typoz.util`', '한글 유틸리티 객체. 아래 Util 항목 참고.'],
                    ['`typoz.config`', '현재 전역 설정.'],
                    ['`typoz.typeNodes`', '등록된 TypeNode 배열.'],
                    ['`typoz.typeBuilderNodes`', '등록된 TypeBuilder 배열.'],
                  ]}
                />
              </Sub>
            </Section>

            <Section id="typebuilder" title="TypeBuilder">
              <P>
                `typoz.createBuilder()`로 얻습니다. 동작 메서드는 체이닝할 수
                있고, 마지막에 `run()` 또는 `forever()`로 실행합니다. `select()`와
                `config()`를 먼저 호출하세요. `config()`는 설정을 바꾸지 않을
                때도 한 번 호출해야 대상 요소가 초기화됩니다.
              </P>
              <Code
                code={`typoz
  .createBuilder()
  .select('#hero')
  .config({ speed: { write: 1.5 } })
  .write('문장을 쓰고')
  .pause(1)
  .erase(2)
  .write('고쳐 씁니다.')
  .run();`}
              />
              <Sub title="메서드">
                <DocTable
                  headers={['메서드', '설명']}
                  rows={[
                    ['`select(selector)`', '대상 요소를 id·class 선택자로 지정합니다.'],
                    ['`config(config?)`', '이 빌더의 설정을 적용합니다. 형식은 전역 설정과 같고, `nodes` 항목은 제외됩니다. 인자를 생략하면 기본 설정을 적용합니다.'],
                    ['`write(word, speed?)`', '현재 커서 위치에 문장을 타이핑합니다. 한글은 자모 조합 단계로, 그 외 문자는 한 자씩 씁니다. `speed`를 주면 이 구간만 그 속도로 씁니다.'],
                    ['`erase(value = 1, speed?)`', '커서 앞 글자를 `value`개 지웁니다.'],
                    ['`allErase(speed?)`', '쓴 내용을 전부 지웁니다.'],
                    ['`move(value, speed?)`', '커서를 `value`칸 이동합니다. 음수는 왼쪽, 양수는 오른쪽입니다.'],
                    ['`pause(sec)`', '흐름 중간에 `sec`초 쉽니다.'],
                    ['`addplace(point, word)`', '현재 위치에 `word`를 한 번에 넣고 커서를 `point`칸 이동합니다.'],
                    ['`replace(point, word)`', '현재 위치의 글자를 `word`로 바꾸고 커서를 `point`칸 이동합니다.'],
                    ['`run()`', '쌓인 흐름을 한 번 실행합니다. 완료를 기다릴 수 있는 Promise를 반환합니다.'],
                    ['`forever(skipErase = false)`', '흐름을 무한 반복합니다. 기본은 반복 사이에 지우기 모션이 있고, `true`를 주면 지우지 않고 바로 다시 시작합니다. 반복 사이 대기 시간은 `delay` 옵션을 따릅니다.'],
                    ['`pauseRender()`', '실행 중인 렌더링을 일시정지합니다.'],
                    ['`resumeRender()`', '일시정지한 렌더링을 재개합니다. 일시정지한 적이 없으면 아무 일도 하지 않습니다.'],
                    ['`destroy()`', '빌더를 정지하고 대상 요소의 원래 내용을 복원합니다.'],
                    ['`conf(config?)`', '**deprecated** (v0.0.19부터). `config()`를 사용하세요.'],
                  ]}
                />
              </Sub>
              <Sub title="속성">
                <DocTable
                  headers={['속성', '설명']}
                  rows={[
                    ['`builder.name`', '빌더의 고유 이름. `typoz.pause(name)`·`typoz.resume(name)`에 사용할 수 있습니다.'],
                    ['`builder.id`', '빌더의 고유 id.'],
                  ]}
                />
              </Sub>
            </Section>

            <Section id="options" title="옵션">
              <P>
                `globalConfig()`, `nodes[].config`, 빌더 `config()`에 같은
                형식으로 넘깁니다. 바꾸고 싶은 항목만 적으면 나머지는 기본값을
                유지합니다. 빌더 `config()`에서는 `nodes`를 사용할 수 없습니다.
              </P>
              <DocTable
                headers={['이름', '타입', '기본값', '설명']}
                rows={[
                  ['`autoRender`', '`boolean`', '`true`', '`globalConfig()` 호출 시 자동으로 렌더링을 시작합니다. `false`면 `render()`를 직접 호출해야 합니다.'],
                  ['`querySelector`', '`string | string[]`', "`'.typoz'`", '자동 렌더링이 탐색할 선택자.'],
                  ['`nodes`', '`Node[]`', '`[]`', '코드로 지정하는 대상 요소 목록. 아래 Node 항목 참고.'],
                  ['`speed.write`', '`number`', '`1`', '쓰기 속도. 클수록 빠릅니다. 1이면 한 단계당 약 100ms입니다. 0 이하·숫자가 아닌 값은 무시됩니다.'],
                  ['`speed.erase`', '`number`', '`5`', '지우기 속도. 클수록 빠릅니다. 0 이하·숫자가 아닌 값은 무시됩니다.'],
                  ['`delay`', '`number`', '`3`', '다 쓴 뒤와 지운 뒤 머무는 시간(초).'],
                  ['`mode.erase`', '`boolean`', '`true`', '문장을 쓴 뒤 지우는 모션을 사용할지 여부. 끄면 지우지 않고 다음 문장으로 넘어갑니다.'],
                  ['`mode.divide`', '`boolean`', '`true`', '단어 단위로 요소를 나눠 렌더링합니다. 끄면 텍스트 전체를 한 덩어리로 렌더링합니다.'],
                  ['`mode.realTyping`', '`boolean`', '`false`', '랜덤 속도 모드 자리입니다. **현재 버전에서는 동작이 구현되어 있지 않습니다.**'],
                  ['`style.cursor.color`', '`string`', "`'#56565656'`", '커서 색상. 안전한 색상 값만 허용됩니다.'],
                  ['`style.cursor.dir`', "`'vertical' | 'horizontal'`", "`'vertical'`", '커서 방향.'],
                  ['`style.cursor.size`', '`number`', '`1`', '커서 크기 배율.'],
                  ['`style.cursor.distance`', '`number`', '`0.1`', '글자와 커서 사이 거리.'],
                  ['`style.cursor.blink`', '`boolean`', '`true`', '**deprecated**. 커서 깜빡임 여부.'],
                  ['`style.cursor.blinkTime`', '`number`', '`1`', '**deprecated**. 깜빡임 속도.'],
                  ['`style.cursor.content`', '`string`', "`''`", '**deprecated**. 커서에 표시할 기호.'],
                ]}
              />
              <Sub title="Node">
                <P>`nodes` 배열의 각 항목입니다.</P>
                <DocTable
                  headers={['이름', '타입', '설명']}
                  rows={[
                    ['`select`', '`string`', '대상 요소의 id·class 선택자.'],
                    ['`words`', '`string[]`', '타이핑할 문장 목록. 순서대로 반복합니다. 요소에 원래 텍스트가 있으면 그 문장도 목록에 포함됩니다.'],
                    ['`config`', '`object`', '이 요소에만 적용할 설정. 적지 않은 항목은 전역 설정을 따릅니다.'],
                  ]}
                />
                <Code
                  code={`typoz.globalConfig({
  nodes: [
    {
      select: '#target1',
      words: ['첫 번째 문장입니다.', '두 번째 문장입니다.'],
      config: { speed: { write: 2 } },
    },
  ],
});`}
                />
              </Sub>
            </Section>

            <Section id="util" title="Util (since v0.1.1)">
              <P>
                {"한글 처리 유틸리티입니다. `typoz.util`로 접근합니다. 조사 종류는 `'은/는'`, `'이/가'`, `'을/를'`, `'과/와'` 네 가지입니다."}
              </P>
              <Code
                code={`const typoz = new Typoz();

typoz.util.josa('라면', '과/와'); // '라면과'
typoz.util.josa('사과', '과/와'); // '사과와'
typoz.util.checkJosa('라면와'); // '라면과' (잘못된 조사를 바로잡음)
typoz.util.searchByOnset(['라면', '사과', '라디오'], 'ㄹㅁ'); // ['라면']
typoz.util.verbToContinue('모르다'); // '몰라'`}
              />
              <DocTable
                headers={['메서드', '설명']}
                rows={[
                  ['`josa(word, type)`', '단어에 받침 유무에 맞는 조사를 붙여 반환합니다.'],
                  ['`josaOnly(word, type)`', '조사만 골라 반환합니다.'],
                  ['`josaWith(words, type)`', "단어 목록을 조사로 이어 붙입니다. 예: `['라면', '사과']` + `'과/와'` → `'라면과 사과'`"],
                  ['`josaAnd(words, type)`', '단어 목록을 쉼표와 "그리고"로 이어 붙입니다.'],
                  ['`hasJosa(word)`', '단어 끝에 조사가 붙어 있는지 확인합니다.'],
                  ['`extractJosa(word)`', '단어 끝의 조사를 추출합니다. 없으면 `undefined`.'],
                  ['`isCorrectJosa(word)`', '붙은 조사가 올바른지 확인합니다. 조사가 없으면 `undefined`.'],
                  ['`withCorrectJosa(word)`', '잘못 붙은 조사를 올바른 조사로 바꿔 반환합니다.'],
                  ['`checkJosa(wordWithJosa)`', '조사가 붙은 단어를 검사해 바로잡은 결과를 반환합니다.'],
                  ['`checkJosa(noun, josa)`', '명사와 조사를 받아 올바른 조합으로 반환합니다.'],
                  ['`checkOta(sentence)`', '문장에서 조사 오류(잘못된 조사, 띄어 쓴 조사)를 찾아 목록으로 반환합니다.'],
                  ['`searchByOnset(words, onset, options?)`', '초성이 일치하는 단어를 찾습니다. 한글이 아닌 단어가 있으면 콘솔에 오류를 출력하고, `options.withThrow`가 `true`면 예외를 던집니다.'],
                  ['`verbToContinue(verb)`', "동사·형용사를 연결형으로 변환합니다. 예: `'모르다'` → `'몰라'`, `'돕다'` → `'도와'`"],
                  ['`splitIndex(words, index)`', '문자열을 지정 위치에서 둘로 나눕니다.'],
                  ['`splitIndexes(words, ...indexes)`', '문자열을 여러 위치에서 나눕니다.'],
                  ['`findJosa(josa)`', "조사 하나로 종류를 찾습니다. 예: `'과'` → `'과/와'`"],
                  ['`findJosaKey(josa)`', "조사 종류의 키를 찾습니다. 예: `'과'` → `'GwaWa'`"],
                ]}
              />
              <P>조사 종류 상수는 `Util.Josa`로도 접근할 수 있습니다.</P>
              <Code
                code={`import { Util } from 'typoz';

Util.Josa.EnNn; // '은/는'
Util.Josa.EiGa; // '이/가'
Util.Josa.ElRl; // '을/를'
Util.Josa.GwaWa; // '과/와'`}
              />
            </Section>

            <Section id="exports" title="그 밖의 내보내기">
              <DocTable
                headers={['이름', '설명']}
                rows={[
                  ['`version`', '현재 버전 문자열.'],
                  ['`Parser`', '텍스트를 타이핑 단계로 분해하는 내부 파서 클래스.'],
                  ['`KoreanParser`', '한글 자모 분해·조합을 담당하는 내부 파서 클래스.'],
                  ['`Util`', '유틸리티 클래스. 인스턴스는 `typoz.util` 사용을 권장합니다.'],
                ]}
              />
            </Section>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

export default Advanced;
