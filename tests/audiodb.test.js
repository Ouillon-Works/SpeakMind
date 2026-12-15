import { describe, it, expect, beforeEach } from 'vitest';
import 'fake-indexeddb/auto';
import { saveAudio, getAudio, deleteAudio, pruneAudio } from '../src/services/audiodb.js';

const blob = (n) => new Blob([new Uint8Array(n)], { type: 'audio/webm' });

beforeEach(async () => {
  // 清空数据库：关闭并删除
  const req = indexedDB.deleteDatabase('speakmind-audio');
  await new Promise((res) => {
    req.onsuccess = req.onerror = req.onblocked = res;
  });
});

describe('audiodb', () => {
  it('保存后能读回 blob', async () => {
    const id = await saveAudio(blob(10));
    const got = await getAudio(id);
    expect(got.blob.size).toBe(10);
    expect(got.createdAt).toBeGreaterThan(0);
  });

  it('deleteAudio 删除后读不到', async () => {
    const id = await saveAudio(blob(5));
    await deleteAudio(id);
    expect(await getAudio(id)).toBeUndefined();
  });

  it('pruneAudio 只保留最近 keep 条', async () => {
    const ids = [];
    for (let i = 0; i < 5; i++) {
      ids.push(await saveAudio(blob(1)));
      // 保证 createdAt 有差异
      await new Promise((r) => setTimeout(r, 5));
    }
    await pruneAudio(2);
    expect(await getAudio(ids[0])).toBeUndefined();
    expect(await getAudio(ids[1])).toBeUndefined();
    expect(await getAudio(ids[4])).toBeDefined();
  });

  it('saveAudio 超过 50 条自动清理', async () => {
    const first = await saveAudio(blob(1));
    await new Promise((r) => setTimeout(r, 3));
    let last = first;
    for (let i = 1; i < 52; i++) {
      last = await saveAudio(blob(1));
      await new Promise((r) => setTimeout(r, 3));
    }
    // 不调用 pruneAudio，验证自动清理已经生效
    expect(await getAudio(first)).toBeUndefined();
    expect(await getAudio(last)).toBeDefined();
  });
});
