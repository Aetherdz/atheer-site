import { useEffect, useState } from 'react';
import { LINKS } from '../data/links';

export interface ReleaseInfo {
  tag: string;
  zipUrl: string;
  sizeKB: number;
  readyZipUrl: string;
  readySizeMB: string;
  stars: number | null;
}

const FALLBACK: ReleaseInfo = {
  tag: 'v2.4.0',
  zipUrl: LINKS.latestZip,
  sizeKB: 124,
  readyZipUrl: LINKS.readyZip,
  readySizeMB: '30.3',
  stars: null,
};

const CACHE_KEY = 'atheer_gh_release_v2';
const CACHE_TTL_MS = 10 * 60 * 1000;

function readCache(): ReleaseInfo | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.expiresAt > Date.now() && parsed.data) {
      return parsed.data as ReleaseInfo;
    }
  } catch {}
  return null;
}

function writeCache(data: ReleaseInfo) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, expiresAt: Date.now() + CACHE_TTL_MS }));
  } catch {}
}

let inflightPromise: Promise<ReleaseInfo> | null = null;

async function fetchReleaseData(): Promise<ReleaseInfo> {
  const cached = readCache();
  if (cached) return cached;
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    try {
      const [relRes, repoRes] = await Promise.all([
        fetch('https://api.github.com/repos/Aetherdz/atheer-bot/releases/latest', {
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch('https://api.github.com/repos/Aetherdz/atheer-bot', {
          headers: { Accept: 'application/vnd.github+json' },
        }),
      ]);

      let tag: string = FALLBACK.tag;
      let zipUrl: string = FALLBACK.zipUrl;
      let sizeKB: number = FALLBACK.sizeKB;
      let readyZipUrl: string = FALLBACK.readyZipUrl;
      let readySizeMB: string = FALLBACK.readySizeMB;
      let stars: number | null = FALLBACK.stars;

      if (relRes.ok) {
        const rel = await relRes.json();
        if (typeof rel?.tag_name === 'string' && rel.tag_name.trim()) {
          tag = rel.tag_name.trim();
        }
        const assets: Array<{ name?: string; browser_download_url?: string; size?: number }> =
          Array.isArray(rel?.assets) ? rel.assets : [];

        const readyAsset = assets.find(
          (a) => typeof a?.name === 'string' && a.name.endsWith('-ready.zip')
        );
        const lightAsset = assets.find(
          (a) => typeof a?.name === 'string' && a.name.endsWith('.zip') && !a.name.endsWith('-ready.zip')
        );

        if (lightAsset?.browser_download_url) {
          zipUrl = lightAsset.browser_download_url;
          if (typeof lightAsset.size === 'number' && lightAsset.size > 0) {
            sizeKB = Math.max(1, Math.round(lightAsset.size / 1024));
          }
        }
        if (readyAsset?.browser_download_url) {
          readyZipUrl = readyAsset.browser_download_url;
          if (typeof readyAsset.size === 'number' && readyAsset.size > 0) {
            readySizeMB = (readyAsset.size / (1024 * 1024)).toFixed(1);
          }
        }
      }

      if (repoRes.ok) {
        const repo = await repoRes.json();
        if (typeof repo?.stargazers_count === 'number') {
          stars = repo.stargazers_count;
        }
      }

      const result: ReleaseInfo = { tag, zipUrl, sizeKB, readyZipUrl, readySizeMB, stars };
      writeCache(result);
      return result;
    } catch {
      return FALLBACK;
    } finally {
      inflightPromise = null;
    }
  })();

  return inflightPromise;
}

export function useLatestRelease(): ReleaseInfo {
  const [info, setInfo] = useState<ReleaseInfo>(() => readCache() ?? FALLBACK);

  useEffect(() => {
    let active = true;
    fetchReleaseData().then((data) => {
      if (active) setInfo(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return info;
}
