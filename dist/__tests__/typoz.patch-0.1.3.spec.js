/**
 * @vitest-environment jsdom
 */
import Typoz, { Parser } from '../src/index.js';
import { DEFAULT_CONFIG } from '../src/utils/global.instance.js';
import { getCursorStyle } from '../src/utils/feature.js';
import { afterEach, describe, expect, it } from 'vitest';
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
describe('[0.1.3 특성화 테스트] 현재 동작 고정', () => {
    afterEach(() => {
        document.body.innerHTML = '';
        document.head
            .querySelectorAll('[typoz-styles]')
            .forEach((style) => style.remove());
    });
    it('[Parser] 안녕 / parse 테스트 / 빈 문자열 / 공백', () => {
        const parser = new Parser();
        expect(parser.parse('안녕')).toStrictEqual([
            ['ㅇ', '아', '안'],
            ['ㄴ', '녀', '녕'],
        ]);
        expect(parser.parse('parse 테스트')).toStrictEqual([
            ['p'],
            ['a'],
            ['r'],
            ['s'],
            ['e'],
            [' '],
            ['ㅌ', '테'],
            ['ㅅ', '스'],
            ['ㅌ', '트'],
        ]);
        expect(parser.parse('')).toStrictEqual([]);
        expect(parser.parse('안녕 하세요')[2]).toStrictEqual([' ']);
    });
    it('[설정] 기본값과 부분 설정 병합', () => {
        const typoz = new Typoz();
        typoz.initialize();
        expect(typoz.config.speed).toStrictEqual({ write: 1, erase: 5 });
        expect(typoz.config.mode.divide).toBeTruthy();
        typoz.globalConfig({ autoRender: false, speed: { write: 3 } });
        expect(typoz.config.speed.write).toStrictEqual(3);
        expect(typoz.config.speed.erase).toStrictEqual(5);
        expect(typoz.config.mode.erase).toBeTruthy();
    });
    it('[DOM] .typoz 요소 1개 렌더링과 nodes 설정 적용', () => {
        const el = document.createElement('div');
        el.classList.add('typoz');
        el.innerText = '안녕';
        const nodeEl = document.createElement('div');
        nodeEl.classList.add('kimson');
        nodeEl.innerText = '테스트';
        document.body.append(el, nodeEl);
        const typoz = new Typoz();
        typoz.initialize();
        typoz.globalConfig({
            nodes: [
                {
                    select: '.kimson',
                    words: ['안녕하세요'],
                    config: { mode: { erase: false } },
                },
            ],
        });
        expect(typoz.typeNodes.length).toStrictEqual(2);
        const node = typoz.typeNodes.find((typeNode) => typeNode.element === nodeEl);
        expect(node.config.mode.erase).toBeFalsy();
        expect(typoz.config.mode.erase).toBeTruthy();
        typoz.destroy();
    });
});
describe('[0.1.3 패치 회귀 테스트]', () => {
    afterEach(() => {
        document.body.innerHTML = '';
        document.head
            .querySelectorAll('[typoz-styles]')
            .forEach((style) => style.remove());
    });
    it('[pause] 이름 지정 pause가 빌더를 실제로 멈춘다', async () => {
        const el = document.createElement('div');
        el.id = 'target';
        document.body.append(el);
        const typoz = new Typoz();
        typoz.initialize();
        const builder = typoz
            .createBuilder()
            .select('#target')
            .config({ speed: { write: 1000 } })
            .write('hello');
        typoz.pause(builder.name);
        const running = builder.run();
        await wait(50);
        expect(el.textContent).toStrictEqual('');
        typoz.resume(builder.name);
        await running;
        expect(el.textContent).toStrictEqual('hello');
    });
    it('[설정 격리] 빌더 A의 설정이 빌더 B와 기본값을 오염시키지 않는다', () => {
        const elA = document.createElement('div');
        elA.id = 'a';
        const elB = document.createElement('div');
        elB.id = 'b';
        document.body.append(elA, elB);
        const typoz = new Typoz();
        typoz.initialize();
        const builderA = typoz
            .createBuilder()
            .select('#a')
            .config({ speed: { write: 9 } });
        const builderB = typoz.createBuilder().select('#b').config();
        expect(builderA._config.speed.write).toStrictEqual(9);
        expect(builderB._config.speed.write).toStrictEqual(1);
        expect(DEFAULT_CONFIG.speed.write).toStrictEqual(1);
    });
    it('[XSS] HTML처럼 생긴 문자열은 글자로 렌더링된다', async () => {
        const el = document.createElement('div');
        el.id = 'target';
        document.body.append(el);
        const typoz = new Typoz();
        typoz.initialize();
        await typoz
            .createBuilder()
            .select('#target')
            .config({ speed: { write: 1000 } })
            .write('<b>테스트</b>')
            .run();
        expect(el.querySelector('b')).toBeNull();
        expect(el.textContent).toStrictEqual('<b>테스트</b>');
    });
    it('[resume 가드] pause 없이 resume을 불러도 터지지 않는다', () => {
        const el = document.createElement('div');
        el.id = 'target';
        document.body.append(el);
        const typoz = new Typoz();
        typoz.initialize();
        const builder = typoz.createBuilder().select('#target').config();
        expect(() => builder.resumeRender()).not.toThrow();
        expect(() => typoz.resume(builder.name)).not.toThrow();
        expect(() => typoz.resume()).not.toThrow();
        expect(() => typoz.resume('없는-이름')).not.toThrow();
    });
    it('[속도 검증] 0 이하이거나 숫자가 아닌 속도값은 기본값을 유지한다', () => {
        const typoz = new Typoz();
        typoz.initialize();
        typoz.globalConfig({
            autoRender: false,
            // @ts-expect-error 잘못된 입력 검증용
            speed: { write: 0, erase: 'fast' },
        });
        expect(typoz.config.speed.write).toStrictEqual(1);
        expect(typoz.config.speed.erase).toStrictEqual(5);
        typoz.globalConfig({ autoRender: false, speed: { write: -2 } });
        expect(typoz.config.speed.write).toStrictEqual(1);
    });
    it('[커서 스타일] 악의적인 color/content가 CSS를 탈출하지 못한다', () => {
        const style = getCursorStyle({
            blink: true,
            blinkTime: 1,
            content: '"; } body { display: none; } /*',
            color: 'red; } body { display: none',
            dir: 'vertical',
            size: 1,
            distance: 0.1,
        });
        // content의 따옴표가 이스케이프되어 CSS 문자열을 빠져나오지 못하고,
        // 잘못된 color는 기본값으로 대체된다.
        expect(style).toContain('content: "\\"; } body');
        expect(style).not.toContain('content: "";');
        expect(style).toContain('#56565656');
    });
});
//# sourceMappingURL=typoz.patch-0.1.3.spec.js.map