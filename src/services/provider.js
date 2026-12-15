export const providers = {
  deepseek: { name: 'DeepSeek', endpoint: 'https://api.deepseek.com/chat/completions' },
  ark: {
    name: '豆包 · 火山方舟',
    endpoint: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
  },
};
// Credentials live only in this closure; configuration is never serialized into a practice record.
export function createProvider(config, invoke = globalThis.window?.__TAURI__?.core?.invoke) {
  if (!config?.key || !config.model || !Object.hasOwn(providers, config.type)) return null;
  const { type: provider, key, model } = config;
  const { name, endpoint } = providers[provider];
  return {
    name,
    request: async (prompt) => {
      if (invoke) return invoke('review', { provider, key, model, prompt });
      const result = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }], stream: false }),
        redirect: 'error',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(90000),
      });
      if (!result.ok) throw new Error(`请求失败 (${result.status})`);
      return (await result.json()).choices?.[0]?.message?.content;
    },
  };
}
