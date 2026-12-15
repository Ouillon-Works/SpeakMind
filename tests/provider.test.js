import { it, expect, vi } from 'vitest';
import { createProvider } from '../src/services/provider.js';
it('requires user configuration and fixed provider', () => {
  for (const p of [null, {}, { type: 'arbitrary', key: 'demo', model: 'example' }])
    expect(createProvider(p)).toBeNull();
});
it('invokes only after explicit request, sending text to desktop', async () => {
  const invoke = vi.fn().mockResolvedValue('文字建议');
  const ai = createProvider({ type: 'ark', key: 'demo', model: 'example' }, invoke);
  expect(invoke).not.toHaveBeenCalled();
  expect(await ai.request('我的稿件')).toBe('文字建议');
  expect(invoke).toHaveBeenCalledWith('review', {
    provider: 'ark',
    model: 'example',
    key: 'demo',
    prompt: '我的稿件',
  });
});
