(function (root) {
  'use strict';

  const SAVE_SCHEMA_VERSION = 2;

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function migrateSaveData(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const data = { ...raw };
    const version = Number.isFinite(data.schemaVersion) ? data.schemaVersion : 1;

    if (version < 2) {
      if (typeof data.money !== 'number' || !Number.isFinite(data.money) || data.money < 0) {
        data.money = 0;
      }
      if (!Array.isArray(data.caught)) data.caught = [];
      if (!Array.isArray(data.livewell)) data.livewell = [];
      if (!data.upgrades || typeof data.upgrades !== 'object') data.upgrades = {};
      data.schemaVersion = SAVE_SCHEMA_VERSION;
    }

    return data;
  }

  function loadSaveState(storage, primaryKey, legacyKey) {
    if (!storage || typeof storage.getItem !== 'function') return null;
    try {
      const rawStr = storage.getItem(primaryKey) || (legacyKey ? storage.getItem(legacyKey) : null);
      if (!rawStr) return null;
      const parsed = JSON.parse(rawStr);
      return migrateSaveData(parsed);
    } catch {
      return null;
    }
  }

  function saveSaveState(storage, key, payload) {
    if (!storage || typeof storage.setItem !== 'function') return false;
    try {
      const data = { ...payload, schemaVersion: SAVE_SCHEMA_VERSION };
      storage.setItem(key, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }

  function createAdaptiveQualityController(options = {}) {
    const minRatio = options.minRatio ?? 0.75;
    const maxRatio = options.maxRatio ?? 2;
    const highFrameMs = options.highFrameMs ?? 28; // ~35 fps -> scale down
    const lowFrameMs = options.lowFrameMs ?? 15;   // ~66 fps -> scale up
    const windowSize = options.windowSize ?? 45;
    const cooldownFrames = options.cooldownFrames ?? 60;
    const step = options.step ?? 0.25;

    let currentRatio = Math.min(maxRatio, Math.max(minRatio, options.initialRatio ?? maxRatio));
    const samples = [];
    let sinceChange = 0;

    return {
      getRatio() {
        return currentRatio;
      },
      recordFrame(dtMs) {
        if (!Number.isFinite(dtMs) || dtMs <= 0 || dtMs > 250) return currentRatio;
        samples.push(dtMs);
        if (samples.length > windowSize) samples.shift();
        sinceChange += 1;

        if (samples.length < windowSize || sinceChange < cooldownFrames) {
          return currentRatio;
        }

        const avgMs = samples.reduce((sum, v) => sum + v, 0) / samples.length;
        let nextRatio = currentRatio;
        if (avgMs > highFrameMs && currentRatio > minRatio) {
          nextRatio = Math.max(minRatio, +(currentRatio - step).toFixed(2));
        } else if (avgMs < lowFrameMs && currentRatio < maxRatio) {
          nextRatio = Math.min(maxRatio, +(currentRatio + step).toFixed(2));
        }

        if (nextRatio !== currentRatio) {
          currentRatio = nextRatio;
          samples.length = 0;
          sinceChange = 0;
        }
        return currentRatio;
      },
    };
  }

  function disposeMaterial(mat) {
    if (!mat || typeof mat !== 'object') return;
    for (const key of Object.keys(mat)) {
      const val = mat[key];
      if (val && typeof val === 'object' && val.isTexture && typeof val.dispose === 'function') {
        val.dispose();
      }
    }
    if (typeof mat.dispose === 'function') {
      mat.dispose();
    }
  }

  function disposeObject3D(node) {
    if (!node || typeof node !== 'object') return;
    if (typeof node.traverse === 'function') {
      node.traverse((child) => {
        if (child.geometry && typeof child.geometry.dispose === 'function') {
          child.geometry.dispose();
        }
        if (Array.isArray(child.material)) {
          child.material.forEach(disposeMaterial);
        } else if (child.material) {
          disposeMaterial(child.material);
        }
      });
    }
  }

  const api = {
    SAVE_SCHEMA_VERSION,
    escapeHtml,
    migrateSaveData,
    loadSaveState,
    saveSaveState,
    createAdaptiveQualityController,
    disposeObject3D,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.CapeFishingHelpers = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
