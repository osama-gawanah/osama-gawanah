export function normalizeHeroConfig(config: Record<string, unknown>): Record<string, unknown>;
export function createHeroRenderer(host: HTMLElement, canvas: HTMLCanvasElement, config: { current: Record<string, unknown> }): { dispose(): void; wake(): void } | null;
export function fitHeroTitle(title: HTMLElement): void;
