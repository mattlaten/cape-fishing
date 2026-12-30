import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import helpers from '../src/helpers.js';

const {
  SAVE_SCHEMA_VERSION,
  escapeHtml,
  migrateSaveData,
  loadSaveState,
  saveSaveState,
  createAdaptiveQualityController,
  disposeObject3D,
} = helpers;

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

describe('escapeHtml', () => {
  it('escapes HTML special characters', () => {
    assert.equal(escapeHtml('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
    assert.equal(escapeHtml("R10 & O'Brien"), 'R10 &amp; O&#39;Brien');
  });

  it('handles nullish values safely', () => {
    assert.equal(escapeHtml(null), '');
    assert.equal(escapeHtml(undefined), '');
  });
});

describe('save migration and storage helpers', () => {
  it('migrates legacy unversioned save data to current schema', () => {
    const migrated = migrateSaveData({ money: -50, caught: 'bad' });
    assert.equal(migrated.schemaVersion, SAVE_SCHEMA_VERSION);
    assert.equal(migrated.money, 0);
    assert.deepEqual(migrated.caught, []);
    assert.deepEqual(migrated.livewell, []);
    assert.deepEqual(migrated.upgrades, {});
  });

  it('loads legacy key when primary key is absent and handles corrupt JSON', () => {
    const storage = createMemoryStorage({ cape_angler_v1: JSON.stringify({ money: 250 }) });
    const loaded = loadSaveState(storage, 'cape_fishing_v2', 'cape_angler_v1');
    assert.equal(loaded.money, 250);
    assert.equal(loaded.schemaVersion, SAVE_SCHEMA_VERSION);

    const corrupt = createMemoryStorage({ cape_fishing_v2: '{not-valid-json' });
    assert.equal(loadSaveState(corrupt, 'cape_fishing_v2', 'cape_angler_v1'), null);
  });

  it('stamps schemaVersion on save', () => {
    const storage = createMemoryStorage();
    assert.equal(saveSaveState(storage, 'cape_fishing_v2', { money: 420 }), true);
    const parsed = JSON.parse(storage.getItem('cape_fishing_v2'));
    assert.equal(parsed.money, 420);
    assert.equal(parsed.schemaVersion, SAVE_SCHEMA_VERSION);
  });
});

describe('createAdaptiveQualityController', () => {
  it('scales DPR down under sustained slow frames and back up when fast', () => {
    const ctrl = createAdaptiveQualityController({
      initialRatio: 1.5,
      minRatio: 0.75,
      maxRatio: 2,
      windowSize: 5,
      cooldownFrames: 5,
      step: 0.25,
    });
    for (let i = 0; i < 5; i++) ctrl.recordFrame(40);
    assert.equal(ctrl.getRatio(), 1.25);

    for (let i = 0; i < 5; i++) ctrl.recordFrame(10);
    assert.equal(ctrl.getRatio(), 1.5);
  });

  it('ignores outlier frame times (e.g. tab resume spikes)', () => {
    const ctrl = createAdaptiveQualityController({ initialRatio: 1.5, windowSize: 3, cooldownFrames: 3 });
    for (let i = 0; i < 10; i++) ctrl.recordFrame(1000);
    assert.equal(ctrl.getRatio(), 1.5);
  });
});

describe('disposeObject3D', () => {
  it('disposes geometry, materials, and textures recursively', () => {
    let geoDisposed = 0;
    let matDisposed = 0;
    let texDisposed = 0;
    const node = {
      traverse(cb) {
        cb({
          geometry: { dispose: () => { geoDisposed += 1; } },
          material: {
            map: { isTexture: true, dispose: () => { texDisposed += 1; } },
            dispose: () => { matDisposed += 1; },
          },
        });
      },
    };
    disposeObject3D(node);
    assert.equal(geoDisposed, 1);
    assert.equal(matDisposed, 1);
    assert.equal(texDisposed, 1);
  });
});
