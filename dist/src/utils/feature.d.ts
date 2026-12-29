import { CursorStyle, HTMLTypozElement, Options, RecursivePartial } from '../index.js';
/**
 * 속도값 검증: 양의 유한한 숫자가 아니면 fallback을 반환합니다.
 * speed.write/erase가 0 이하이면 간격 계산이 무한대가 되는 것을 막습니다.
 */
export declare function validSpeed(value: unknown, fallback: number): number;
export declare function recursiveConfigApply<T>(config: T, customConfigs: RecursivePartial<T>, parentKey?: string): void;
export declare function createEl(name: string, content: string, attribute?: {
    name: string;
    value: string;
}): HTMLTypozElement;
export declare function getCursorStyle({ blink, blinkTime, content, color, dir, size, distance, }: CursorStyle, name?: string, isBuilder?: boolean): string;
export declare function findElements(querySelector: string | string[]): NodeListOf<HTMLTypozElement>;
export declare function findOne(select: string): HTMLTypozElement;
export declare function trimInnerText(target: HTMLTypozElement): string;
export declare function initializeTypozStyle(styles: string): void;
export declare function copyConfig(config: Options): Options;
export declare function createName(): string;
export declare const deprecatedMessage: (since: string, instead?: string) => void;
