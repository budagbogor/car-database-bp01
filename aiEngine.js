'use strict';

// =============================================================================
// aiEngine.js — Otak AI Grounded Research untuk MOBENG CAR DATABASE
// Mendukung multi-provider (Gemini, OpenAI, Perplexity, OpenRouter, Anthropic,
// dan Custom OpenAI-Compatible) dengan web grounding & ekstraksi sitasi.
// =============================================================================

const PROVIDER_PRESETS = {
  gemini: {
    name: 'Google Gemini (Native Google Search Grounding)',
    base_url: 'https://generativelanguage.googleapis.com/v1beta',
    default_model: 'gemini-2.5-flash',
    supports_grounding: true,
    models: [
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite'
    ]
  },
  perplexity: {
    name: 'Perplexity AI (Real-time Web Grounded)',
    base_url: 'https://api.perplexity.ai',
    default_model: 'sonar-pro',
    supports_grounding: true,
    models: [
      'sonar-pro',
      'sonar',
      'sonar-reasoning-pro',
      'sonar-reasoning'
    ]
  },
  openai: {
    name: 'OpenAI (GPT Search / Responses Web Search)',
    base_url: 'https://api.openai.com/v1',
    default_model: 'gpt-4o-search-preview',
    supports_grounding: true,
    models: [
      'gpt-4o-search-preview',
      'gpt-4o-mini-search-preview',
      'gpt-4.1',
      'gpt-4.1-mini',
      'gpt-4o',
      'o4-mini'
    ]
  },
  openrouter: {
    name: 'OpenRouter (Multi-Model + Web Search Plugin)',
    base_url: 'https://openrouter.ai/api/v1',
    default_model: 'google/gemini-2.5-flash:online',
    supports_grounding: true,
    models: [
      'google/gemini-2.5-flash:online',
      'perplexity/sonar-pro',
      'openai/gpt-4o-mini:online',
      'anthropic/claude-sonnet-4:online',
      'deepseek/deepseek-chat-v3-0324:online'
    ]
  },
  anthropic: {
    name: 'Anthropic Claude (Web Search Tool)',
    base_url: 'https://api.anthropic.com/v1',
    default_model: 'claude-sonnet-4-20250514',
    supports_grounding: true,
    models: [
      'claude-sonnet-4-20250514',
      'claude-3-7-sonnet-20250219',
      'claude-3-5-haiku-20241022'
    ]
  },
  custom: {
    name: 'Custom / OpenAI-Compatible (Groq, DeepSeek, Ollama, Proxy)',
    base_url: 'https://api.openai.com/v1',
    default_model: 'gpt-4o-mini',
    supports_grounding: false,
    models: []
  }
};

function maskApiKey(key) {
  if (!key || typeof key !== 'string') return '';
  const k = key.trim();
  if (k.length <= 8) return '••••••••';
  return `${k.slice(0, 4)}••••••••${k.slice(-4)}`;
}

function sanitizeSecret(msg, secret) {
  let s = String(msg || '');
  if (secret && secret.trim()) {
    const raw = secret.trim();
    s = s.split(raw).join('[REDACTED]');
    s = s.split(encodeURIComponent(raw)).join('[REDACTED]');
  }
  return s;
}

function cleanBaseUrl(url, fallback) {
  return String(url || fallback || '').trim().replace(/\/+$/, '');
}

// ── Ekstrak JSON yang tahan banting dari output AI ───────────────────────────
function extractJSON(text) {
  if (!text || typeof text !== 'string') {
    throw new Error('Respons AI kosong.');
  }
  const trimmed = text.trim();

  // 1. Coba parse langsung
  try { return JSON.parse(trimmed); } catch (_) {}

  // 2. Cari blok markdown ```json ... ``` atau ``` ... ```
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch && fenceMatch[1]) {
    try { return JSON.parse(fenceMatch[1].trim()); } catch (_) {}
  }

  // 3. Cari array/objek terluar
  const firstObj = trimmed.indexOf('{');
  const firstArr = trimmed.indexOf('[');
  let start = -1;
  let endChar = '';
  if (firstObj !== -1 && (firstArr === -1 || firstObj < firstArr)) {
    start = firstObj;
    endChar = '}';
  } else if (firstArr !== -1) {
    start = firstArr;
    endChar = ']';
  }
  if (start !== -1) {
    const end = trimmed.lastIndexOf(endChar);
    if (end > start) {
      const candidate = trimmed.slice(start, end + 1)
        .replace(/,\s*([}\]])/g, '$1'); // hapus trailing comma
      try { return JSON.parse(candidate); } catch (_) {}
    }
  }

  throw new Error('Gagal mem-parsing JSON dari respons AI. Coba ulangi atau ganti model.');
}

// ── Normalisasi nilai agar 100% sesuai format MOBENG CAR DATABASE ────────────
function normalizeFuel(val) {
  const s = String(val || '').toLowerCase();
  if (s.includes('hybrid') || s.includes('hev') || s.includes('phev') || s.includes('e-power') || s.includes('shvs')) {
    return 'Bensin + Listrik (Hybrid HEV / PHEV)';
  }
  if (s.includes('listrik') || s.includes('bev') || s.includes('electric') || s === 'ev') {
    return 'Listrik (BEV)';
  }
  if (s.includes('diesel') || s.includes('solar')) {
    return 'Diesel';
  }
  return 'Bensin';
}

function normalizeTrans(val) {
  const s = String(val || '').toUpperCase();
  if (s.includes('CVT') || s.includes('IVT') || s.includes('E-CVT')) return 'CVT';
  if (s.includes('AMT') || s.includes('AGS')) return 'AMT';
  if (s.includes('MANUAL') || s === 'MT' || s.includes('5-SPEED MT') || s.includes('6-SPEED MT')) return 'Manual';
  return 'AT';
}

function normalizeBrandName(brand) {
  const raw = String(brand || '').trim();
  if (!raw) return '';
  // Pertahankan casing khusus yang sudah umum di DB
  const special = {
    'audi': 'Audi', 'datsun': 'Datsun', 'lepas': 'Lepas',
    'polytron': 'Polytron', 'proton': 'Proton', 'smart': 'smart',
    'vinfast': 'VinFast', 'mercedes-benz': 'MERCEDES', 'mercedes': 'MERCEDES'
  };
  const low = raw.toLowerCase();
  if (special[low]) return special[low];
  return raw.toUpperCase();
}

function normKey(str, merek = '') {
  let s = String(str || '').trim().toLowerCase();
  const b = String(merek || '').trim().toLowerCase();
  if (b && s.startsWith(b + ' ')) s = s.slice(b.length).trim();
  if (b === 'mercedes' && s.startsWith('mercedes-benz ')) s = s.slice('mercedes-benz '.length).trim();
  return s
    .replace(/^(all new|the new|grand new|new|all-new)\s+/i, '')
    .replace(/[^a-z0-9]/g, '');
}

// ── Panggil LLM dengan Grounding per Provider ────────────────────────────────
async function callAI(config, { systemPrompt, userPrompt, temperature = 0.2, maxTokens = 4096 }) {
  const provider = (config.provider || 'gemini').toLowerCase();
  const apiKey   = String(config.api_key || '').trim();
  const model    = String(config.model || PROVIDER_PRESETS[provider]?.default_model || '').trim();
  const baseUrl  = cleanBaseUrl(config.base_url, PROVIDER_PRESETS[provider]?.base_url);
  const useGrounding = config.enable_grounding !== false;

  if (!apiKey) {
    throw new Error('API Key AI belum diisi. Silakan atur di menu Pengaturan AI terlebih dahulu.');
  }
  if (!model) {
    throw new Error('Model AI belum dipilih. Silakan pilih model di menu Pengaturan AI.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000); // 120 detik untuk grounded research

  try {
    // ── 1. GOOGLE GEMINI ──────────────────────────────────────────────────
    if (provider === 'gemini') {
      const url = `${baseUrl}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const invokeGemini = async (withSearch, outTokens) => {
        const payload = {
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature,
            maxOutputTokens: outTokens
          }
        };
        if (withSearch) {
          payload.tools = [{ google_search: {} }];
        }

        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(`Gemini API Error (${res.status}): ${data?.error?.message || JSON.stringify(data)}`);
        }

        const cand = data.candidates?.[0];
        const parts = cand?.content?.parts || [];
        // Pisahkan output utama dari part internal thinking (thought: true)
        const mainText = parts.filter(p => !p.thought && p.text).map(p => p.text).join('\n').trim();
        const fallbackText = parts.filter(p => p.text).map(p => p.text).join('\n').trim();
        const text = mainText || fallbackText;

        const chunks = cand?.groundingMetadata?.groundingChunks || [];
        const sources = chunks
          .filter(c => c.web?.uri)
          .map(c => ({ title: c.web.title || c.web.uri, url: c.web.uri }));

        return {
          text,
          sources,
          grounded: withSearch && sources.length > 0,
          finishReason: cand?.finishReason || data?.promptFeedback?.blockReason || 'UNKNOWN'
        };
      };

      // Thinking models (Gemini 2.5 / 3.x / 4.x) memakai token untuk reasoning,
      // sehingga butuh maxOutputTokens longgar agar jawaban JSON tidak terpotong/kosong.
      const geminiTokens = Math.max(maxTokens, 16384);
      let result = await invokeGemini(useGrounding, geminiTokens);

      // Retry 1: jika kosong karena MAX_TOKENS, naikkan ke 32768
      if (!result.text && result.finishReason === 'MAX_TOKENS') {
        result = await invokeGemini(useGrounding, 32768);
      }

      // Retry 2: jika grounded search mengembalikan candidate kosong, coba fallback tanpa tool
      if (!result.text && useGrounding) {
        result = await invokeGemini(false, 16384);
      }

      if (!result.text) {
        throw new Error(`Respons Gemini kosong (finishReason: ${result.finishReason}). Coba pilih model lain (mis. gemini-2.5-flash / gemini-3.8-flash) di Pengaturan AI.`);
      }

      return { text: result.text, sources: result.sources, grounded: result.grounded };
    }

    // ── 2. ANTHROPIC CLAUDE ───────────────────────────────────────────────
    if (provider === 'anthropic') {
      const url = `${baseUrl}/messages`;
      const payload = {
        model,
        max_tokens: maxTokens,
        temperature,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
      };
      if (useGrounding) {
        payload.tools = [{
          type: 'web_search_20250305',
          name: 'web_search',
          max_uses: 5
        }];
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(`Anthropic API Error (${res.status}): ${data?.error?.message || JSON.stringify(data)}`);
      }

      const blocks = data.content || [];
      const text = blocks.filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
      const sources = [];
      for (const b of blocks) {
        if (b.citations && Array.isArray(b.citations)) {
          for (const c of b.citations) {
            if (c.url) sources.push({ title: c.title || c.url, url: c.url });
          }
        }
      }
      return { text, sources, grounded: useGrounding && sources.length > 0 };
    }

    // ── 3. OPENAI / PERPLEXITY / OPENROUTER / CUSTOM (OpenAI-Compatible) ──
    const isSearchModel = /search-preview/i.test(model);
    let effectiveModel = model;
    const payload = {
      model: effectiveModel,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: maxTokens
    };
    if (!isSearchModel) {
      payload.temperature = temperature;
    }

    if (provider === 'openrouter' && useGrounding) {
      if (!effectiveModel.includes(':online') && !effectiveModel.startsWith('perplexity/')) {
        payload.plugins = [{ id: 'web', max_results: 5 }];
      }
    }
    if (provider === 'openai' && useGrounding && isSearchModel) {
      payload.web_search_options = { search_context_size: 'medium' };
    }

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    };
    if (provider === 'openrouter') {
      headers['HTTP-Referer'] = 'https://mobeng-car-database.local';
      headers['X-Title'] = 'MOBENG CAR DATABASE AI Research';
    }

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(`${provider.toUpperCase()} API Error (${res.status}): ${data?.error?.message || JSON.stringify(data)}`);
    }

    const msg = data.choices?.[0]?.message || {};
    const text = (msg.content || '').trim();
    const sources = [];

    // Perplexity citations
    if (Array.isArray(data.citations)) {
      for (const u of data.citations) {
        if (typeof u === 'string') sources.push({ title: u, url: u });
      }
    }
    // OpenAI / OpenRouter annotations
    if (Array.isArray(msg.annotations)) {
      for (const a of msg.annotations) {
        const u = a?.url_citation?.url || a?.url;
        const t = a?.url_citation?.title || a?.title || u;
        if (u) sources.push({ title: t, url: u });
      }
    }

    return { text, sources, grounded: useGrounding && (sources.length > 0 || provider === 'perplexity' || isSearchModel) };
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request ke AI timeout (>120 detik). Coba kurangi jumlah target atau pilih model lebih cepat.');
    }
    throw new Error(sanitizeSecret(err.message || err, apiKey));
  } finally {
    clearTimeout(timeout);
  }
}

// ── Helper: urutkan model dari versi terbaru ke lama ─────────────────────────
function modelVersionScore(id) {
  const s = String(id || '').toLowerCase();
  const verMatch = s.match(/(\d+)(?:\.(\d+))?/);
  const major = verMatch ? parseInt(verMatch[1], 10) : 0;
  const minor = verMatch && verMatch[2] ? parseInt(verMatch[2], 10) : 0;
  let bonus = 0;
  if (s.includes('pro')) bonus += 30;
  if (s.includes('flash')) bonus += 25;
  if (s.includes('search')) bonus += 20;
  if (s.includes('latest')) bonus += 15;
  if (s.includes('preview') || s.includes('exp')) bonus -= 2;
  if (s.includes('lite') || s.includes('mini')) bonus -= 5;
  return major * 10000 + minor * 100 + bonus;
}

// ── Ambil Daftar Model Terbaru Langsung dari Provider ────────────────────────
async function fetchProviderModels(config) {
  const provider = (config.provider || 'gemini').toLowerCase();
  const apiKey   = String(config.api_key || '').trim();
  const preset   = PROVIDER_PRESETS[provider] || PROVIDER_PRESETS.custom;
  const baseUrl  = cleanBaseUrl(config.base_url, preset.base_url);

  if (!apiKey) {
    return {
      models: preset.models.map(id => ({ id, label: id })),
      live: false,
      note: 'Masukkan API Key terlebih dahulu untuk mengambil daftar model terbaru langsung dari provider.'
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    if (provider === 'gemini') {
      let allRaw = [];
      let pageToken = '';
      for (let page = 0; page < 3; page++) {
        const qs = new URLSearchParams({ pageSize: '100', key: apiKey });
        if (pageToken) qs.set('pageToken', pageToken);
        const res = await fetch(`${baseUrl}/models?${qs.toString()}`, { signal: controller.signal });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error?.message || `HTTP ${res.status}`);
        }
        allRaw.push(...(data.models || []));
        if (!data.nextPageToken) break;
        pageToken = data.nextPageToken;
      }

      const excluded = /(embedding|aqa|imagen|veo|tts|audio|live|robotics|computer-use|learnlm|gemma-2b|bisheng)/i;
      const liveModels = allRaw
        .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
        .map(m => {
          const id = String(m.name || '').replace(/^models\//, '').trim();
          const dn = String(m.displayName || '').trim();
          return {
            id,
            label: dn && dn.toLowerCase() !== id.toLowerCase() ? `${id} — ${dn}` : id
          };
        })
        .filter(m => m.id && /gemini/i.test(m.id) && !excluded.test(m.id))
        .sort((a, b) => modelVersionScore(b.id) - modelVersionScore(a.id));

      if (!liveModels.length) {
        throw new Error('Tidak ada model Gemini generateContent yang ditemukan untuk API key ini.');
      }
      return { models: liveModels, live: true, count: liveModels.length };
    }

    if (provider === 'anthropic') {
      const res = await fetch(`${baseUrl}/models?limit=100`, {
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
      const liveModels = (data.data || [])
        .map(m => ({
          id: m.id,
          label: m.display_name ? `${m.id} — ${m.display_name}` : m.id
        }))
        .filter(m => m.id);
      if (liveModels.length) {
        return { models: liveModels, live: true, count: liveModels.length };
      }
      return { models: preset.models.map(id => ({ id, label: id })), live: false, note: 'Menggunakan daftar preset Anthropic.' };
    }

    if (provider === 'perplexity') {
      return {
        models: preset.models.map(id => ({ id, label: id })),
        live: true,
        count: preset.models.length,
        note: 'Daftar model resmi Perplexity Sonar terbaru.'
      };
    }

    // OpenAI / OpenRouter / Custom OpenAI-Compatible
    const res = await fetch(`${baseUrl}/models`, {
      headers: { 'Authorization': `Bearer ${apiKey}` },
      signal: controller.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);

    let raw = Array.isArray(data.data) ? data.data : [];
    if (provider === 'openai') {
      raw = raw.filter(m => /^(gpt-|o1|o3|o4|chatgpt)/i.test(m.id || '') && !/(audio|realtime|transcribe|tts|image|dall|whisper|embedding|moderation)/i.test(m.id || ''));
    }
    raw.sort((a, b) => (b.created || 0) - (a.created || 0) || modelVersionScore(b.id) - modelVersionScore(a.id));

    const liveModels = raw.slice(0, 120).map(m => ({
      id: m.id,
      label: m.name && m.name !== m.id ? `${m.id} — ${m.name}` : m.id
    }));

    if (!liveModels.length) {
      return { models: preset.models.map(id => ({ id, label: id })), live: false, note: 'Provider tidak mengembalikan daftar model; gunakan preset atau ketik manual.' };
    }
    return { models: liveModels, live: true, count: liveModels.length };
  } catch (e) {
    return {
      models: preset.models.map(id => ({ id, label: id })),
      live: false,
      error: sanitizeSecret(e.message || String(e), apiKey),
      note: `Gagal fetch live model (${sanitizeSecret(e.message || String(e), apiKey)}). Menampilkan preset.`
    };
  } finally {
    clearTimeout(timeout);
  }
}

// ── TAHAP 1: Grounded Discovery — Cari Merek & Model Baru di Indonesia ───────
async function discoverMissingVehicles(config, existingRows, options = {}) {
  const focus    = String(options.focus || 'all').trim();
  const maxItems = Math.min(35, Math.max(5, parseInt(options.maxItems || '20', 10)));
  const todayStr = new Date().toISOString().slice(0, 10);

  // Ringkas database eksisting per merek agar prompt ringkas namun akurat
  const brandMap = new Map();
  const existingBrandSet = new Set();
  const existingPairSet  = new Set();

  for (const r of existingRows) {
    const b = String(r.merek || '').trim();
    const bKey = b.toUpperCase();
    existingBrandSet.add(bKey);
    existingPairSet.add(`${normKey(b)}|${normKey(r.model, b)}`);
    if (!brandMap.has(bKey)) brandMap.set(bKey, new Set());
    brandMap.get(bKey).add(r.model);
  }

  const summaryLines = [];
  for (const [b, models] of [...brandMap.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const list = [...models].slice(0, 25).join(', ');
    const more = models.size > 25 ? ` (+${models.size - 25} lainnya)` : '';
    summaryLines.push(`- ${b}: ${list}${more}`);
  }

  let focusInstruction = 'Semua kategori mobil penumpang & niaga ringan (Bensin, Diesel, Hybrid HEV/PHEV, dan Listrik BEV) dari seluruh merek yang resmi dipasarkan/beredar di Indonesia (GAIKINDO, IIMS, GIIAS, ATPM Indonesia), termasuk merek baru Tiongkok/Eropa/Jepang/Korea yang masuk pasar Indonesia.';
  if (focus === 'ev_hybrid') {
    focusInstruction = 'Fokus khusus pada mobil Listrik (BEV) dan Hybrid (HEV / PHEV / REEV) terbaru yang beredar/resmi meluncur di Indonesia.';
  } else if (focus === 'new_brands') {
    focusInstruction = 'Fokus khusus pada MEREK-MEREK BARU yang resmi masuk pasar Indonesia (misalnya Denza, Jaecoo, Zeekr, Geely, Xpeng, Jetour, Changan, Seres, VinFast, Chery, BYD, AION, GWM, BAIC, Subaru, Lexus, Porsche, Land Rover, dll.) beserta model utamanya yang belum ada di database.';
  } else if (focus === 'latest') {
    focusInstruction = 'Fokus khusus pada model & generasi terbaru rilisan 2024–2026 di pasar otomotif Indonesia (IIMS / GIIAS / peluncuran resmi ATPM).';
  } else if (focus && focus !== 'all') {
    focusInstruction = `Fokus khusus pada pencarian model/varian terbaru atau yang belum ada untuk: "${focus}" di pasar Indonesia.`;
  }

  const systemPrompt = `Anda adalah Ahli Riset Otomotif Indonesia & Data Engineer senior untuk "MOBENG CAR DATABASE".
Tugas Anda adalah melakukan GROUNDED RESEARCH (menggunakan pencarian web terkini) untuk mengidentifikasi MEREK BARU dan MODEL/VARIAN KENDARAAN BARU yang benar-benar beredar / resmi dipasarkan di Indonesia hingga tanggal ${todayStr}, namun BELUM ADA di database saat ini.

ATURAN KETAT:
1. HANYA cantumkan kendaraan yang NYATA beredar/resmi diluncurkan di Indonesia (jangan mengarang model fiktif).
2. JANGAN cantumkan model yang sudah ada di daftar database eksisting.
3. Pisahkan varian powertrain yang berbeda jika memang signifikan (misal Bensin vs Hybrid vs EV).
4. Gunakan kategori baku: MPV, SUV, SUV Compact, SUV 7-seat, SUV Premium 7-seat, SUV Off-road, MPV Premium, Sedan, Sedan Premium, Hatchback, City Car, LCGC Hatchback, LCGC MPV, Crossover, Hot Hatch, Pickup, Pickup Double/Single Cabin, Minibus.
5. Gunakan bahan_bakar baku: "Bensin", "Diesel", "Bensin + Listrik (Hybrid HEV / PHEV)", atau "Listrik (BEV)".
6. WAJIB balas HANYA dengan JSON valid sesuai struktur berikut (tanpa teks tambahan di luar JSON):
{
  "ringkasan_riset": "Ringkasan singkat temuan riset grounded di pasar Indonesia",
  "candidates": [
    {
      "merek": "NAMA MEREK",
      "model": "Nama Model & Varian Spesifik (mis. Generasi/Mesin)",
      "tahun": "2025–sekarang",
      "kategori": "SUV",
      "bahan_bakar": "Listrik (BEV)",
      "alasan": "Alasan singkat (mis. Resmi meluncur di GIIAS 2025, belum ada di DB)"
    }
  ]
}`;

  const userPrompt = `Tanggal hari ini: ${todayStr}
Fokus riset: ${focusInstruction}
Target jumlah temuan: maksimal ${maxItems} model/varian baru yang paling relevan & populer di Indonesia.

DAFTAR DATABASE EKSISTING SAAT INI (${existingRows.length} kendaraan, ${brandMap.size} merek):
${summaryLines.join('\n')}

Lakukan grounded web research sekarang dan kembalikan JSON berisi merek/model/varian kendaraan Indonesia yang BELUM ADA di daftar di atas.`;

  const aiRes = await callAI(config, {
    systemPrompt,
    userPrompt,
    temperature: 0.2,
    maxTokens: 4096
  });

  const parsed = extractJSON(aiRes.text);
  const rawCandidates = Array.isArray(parsed) ? parsed : (parsed.candidates || []);

  // Deduplikasi ketat terhadap database & antar kandidat
  const seenCandidate = new Set();
  const cleanCandidates = [];
  const newBrandsSet = new Set();

  for (const item of rawCandidates) {
    const merek = normalizeBrandName(item.merek);
    const model = String(item.model || '').trim();
    if (!merek || !model) continue;

    const pairKey = `${normKey(merek)}|${normKey(model, merek)}`;
    if (existingPairSet.has(pairKey) || seenCandidate.has(pairKey)) continue;
    seenCandidate.add(pairKey);

    const isNewBrand = !existingBrandSet.has(merek.toUpperCase());
    if (isNewBrand) newBrandsSet.add(merek);

    cleanCandidates.push({
      merek,
      model,
      tahun: String(item.tahun || '2025–sekarang').trim(),
      kategori: String(item.kategori || 'SUV').trim(),
      bahan_bakar: normalizeFuel(item.bahan_bakar),
      is_new_brand: isNewBrand,
      alasan: String(item.alasan || 'Model beredar di Indonesia, belum ada di database').trim()
    });
  }

  // Deduplikasi sources
  const seenUrl = new Set();
  const uniqueSources = [];
  for (const s of (aiRes.sources || [])) {
    if (s.url && !seenUrl.has(s.url)) {
      seenUrl.add(s.url);
      uniqueSources.push(s);
    }
  }

  return {
    ringkasan_riset: parsed.ringkasan_riset || `Ditemukan ${cleanCandidates.length} model/varian baru (${newBrandsSet.size} merek baru) yang belum ada di database.`,
    new_brands_count: newBrandsSet.size,
    new_brands: [...newBrandsSet],
    new_models_count: cleanCandidates.length,
    candidates: cleanCandidates,
    grounded: aiRes.grounded,
    sources: uniqueSources.slice(0, 12)
  };
}

// ── TAHAP 2: Deep Grounded Enrichment — Lengkapi 26 Kolom Spesifikasi ────────
async function enrichVehicleBatch(config, vehicles) {
  const systemPrompt = `Anda adalah Master Technician & Automotive Specification Engineer untuk "MOBENG CAR DATABASE" (Indonesia).
Tugas Anda adalah melakukan GROUNDED RESEARCH mendalam untuk melengkapi SELURUH 26 kolom spesifikasi teknis kendaraan berikut sesuai data resmi pabrikan / buku manual / ATPM Indonesia.

ATURAN FORMAT WAJIB:
1. "bahan_bakar" WAJIB salah satu dari:
   - "Bensin"
   - "Diesel"
   - "Bensin + Listrik (Hybrid HEV / PHEV)"
   - "Listrik (BEV)"
2. "tipe_transmisi" WAJIB salah satu dari: "Manual", "AT", "CVT", "AMT". (Untuk EV single-speed atau DCT gunakan "AT" lalu jelaskan di "detail_transmisi").
3. Untuk kendaraan "Listrik (BEV)":
   - kapasitas_cc: "N/A (Motor Listrik)"
   - viskositas_oli: "Tidak menggunakan oli mesin (Kendaraan Listrik BEV)"
   - standar_oli: "N/A (BEV)"
   - kapasitas_oli: "N/A (BEV)"
   - tipe_coolant: sebutkan Low-Conductivity EV Coolant spesifik mereknya (sirkuit baterai HV & inverter/motor).
   - baterai_traksi: WAJIB sebutkan kimia baterai (LFP / Blade LFP / NMC), kapasitas (kWh), tegangan/platform, dan sistem pendingin.
4. Untuk "Bensin + Listrik (Hybrid HEV / PHEV)":
   - tipe_coolant & kapasitas_coolant: sebutkan sirkuit mesin & sirkuit inverter/HV jika terpisah.
   - baterai_traksi: WAJIB sebutkan kimia (Ni-MH / Li-ion / LFP), kapasitas (kWh), dan tegangan.
5. Untuk "Bensin" / "Diesel" konvensional:
   - baterai_traksi: "Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)" (kecuali Mild Hybrid 12V/48V, sebutkan spesifikasinya).
6. "rekomendasi_aftermarket" WAJIB menggunakan format HTML:
   <div class="rek-item"><strong>Mesin:</strong> ...</div><div class="rek-item"><strong>Transmisi:</strong> ...</div><div class="rek-item"><strong>Rem:</strong> ...</div><div class="rek-item"><strong>Aki (Battery):</strong> ...</div><div class="rek-item"><strong>Coolant:</strong> ...</div>
7. JANGAN gunakan placeholder seperti "Belum terverifikasi" atau "TBD". Lakukan riset nyata!
8. WAJIB balas HANYA dengan JSON array valid berisi objek lengkap untuk setiap kendaraan (semua 26 field harus terisi).`;

  const listText = vehicles.map((v, i) =>
    `${i + 1}. Merek: ${v.merek} | Model: ${v.model} | Tahun: ${v.tahun || '2025–sekarang'} | Kategori: ${v.kategori || ''} | Bahan Bakar: ${v.bahan_bakar || ''}`
  ).join('\n');

  const userPrompt = `Lengkapi spesifikasi teknis akurat (26 kolom) untuk ${vehicles.length} kendaraan pasar Indonesia berikut:
${listText}

Format JSON array dengan key persis:
merek, model, tahun, kategori, bahan_bakar, kode_mesin, kapasitas_cc, tipe_transmisi, detail_transmisi, viskositas_oli, standar_oli, kapasitas_oli, oli_transmisi, tipe_coolant, kapasitas_coolant, tipe_power_steering, fluida_power_steering, tipe_sistem_rem, minyak_rem, ukuran_ban, merek_ban_oem, tekanan_ban, tipe_aki, merek_aki_oem, baterai_traksi, rekomendasi_aftermarket.`;

  const aiRes = await callAI(config, {
    systemPrompt,
    userPrompt,
    temperature: 0.15,
    maxTokens: 8192
  });

  const parsed = extractJSON(aiRes.text);
  const arr = Array.isArray(parsed) ? parsed : (parsed.vehicles || parsed.data || []);

  const enriched = arr.map((raw, idx) => {
    const fallback = vehicles[idx] || {};
    const fuel = normalizeFuel(raw.bahan_bakar || fallback.bahan_bakar);
    const isBEV = fuel === 'Listrik (BEV)';
    const isICE = fuel === 'Bensin' || fuel === 'Diesel';

    return {
      merek: normalizeBrandName(raw.merek || fallback.merek),
      model: String(raw.model || fallback.model || '').trim(),
      tahun: String(raw.tahun || fallback.tahun || '2025–sekarang').trim(),
      kategori: String(raw.kategori || fallback.kategori || 'SUV').trim(),
      bahan_bakar: fuel,
      kode_mesin: String(raw.kode_mesin || (isBEV ? 'PMSM Motor Listrik' : 'Sesuai spesifikasi pabrikan')).trim(),
      kapasitas_cc: isBEV ? 'N/A (Motor Listrik)' : String(raw.kapasitas_cc || '—').trim(),
      tipe_transmisi: normalizeTrans(raw.tipe_transmisi),
      detail_transmisi: String(raw.detail_transmisi || (isBEV ? 'Single-Speed Reduction Gear (EV)' : 'Automatic')).trim(),
      viskositas_oli: isBEV ? 'Tidak menggunakan oli mesin (Kendaraan Listrik BEV)' : String(raw.viskositas_oli || '0W-20 / 5W-30 Full Synthetic').trim(),
      standar_oli: isBEV ? 'N/A (BEV)' : String(raw.standar_oli || 'API SP / ILSAC GF-6A').trim(),
      kapasitas_oli: isBEV ? 'N/A (BEV)' : String(raw.kapasitas_oli || '± 4.0 L').trim(),
      oli_transmisi: String(raw.oli_transmisi || (isBEV ? 'EV Reduction Gear Oil (± 1.2 L)' : 'OEM Genuine Transmission Fluid')).trim(),
      tipe_coolant: String(raw.tipe_coolant || (isBEV ? 'Low-Conductivity EV Coolant (OAT)' : 'OEM Long Life Coolant (P-OAT/OAT 50/50)')).trim(),
      kapasitas_coolant: String(raw.kapasitas_coolant || (isBEV ? '± 7.0 – 10.0 L' : '± 5.5 – 7.0 L')).trim(),
      tipe_power_steering: String(raw.tipe_power_steering || 'Elektrik (EPS)').trim(),
      fluida_power_steering: String(raw.fluida_power_steering || 'Tidak menggunakan fluida (EPS)').trim(),
      tipe_sistem_rem: String(raw.tipe_sistem_rem || 'Depan: Ventilated Disc, Belakang: Disc').trim(),
      minyak_rem: String(raw.minyak_rem || 'DOT 4').trim(),
      ukuran_ban: String(raw.ukuran_ban || 'Cek spesifikasi varian').trim(),
      merek_ban_oem: String(raw.merek_ban_oem || 'OEM Bawaan').trim(),
      tekanan_ban: String(raw.tekanan_ban || 'Depan: 33–36 PSI, Belakang: 33–36 PSI').trim(),
      tipe_aki: String(raw.tipe_aki || 'LN1 / LN2 (12V)').trim(),
      merek_aki_oem: String(raw.merek_aki_oem || 'OEM Bawaan').trim(),
      baterai_traksi: String(raw.baterai_traksi || (isICE ? 'Tidak Ada (Kendaraan ICE Konvensional — Hanya Aki 12V)' : 'High-Voltage Traction Battery')).trim(),
      rekomendasi_aftermarket: String(raw.rekomendasi_aftermarket || '').trim()
    };
  }).filter(v => v.merek && v.model);

  return { vehicles: enriched, sources: aiRes.sources || [], grounded: aiRes.grounded };
}

module.exports = {
  PROVIDER_PRESETS,
  maskApiKey,
  callAI,
  fetchProviderModels,
  discoverMissingVehicles,
  enrichVehicleBatch,
  normKey
};
