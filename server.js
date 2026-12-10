import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

// Đọc .env cục bộ bằng API có sẵn của Node.js; biến môi trường hệ thống luôn được ưu tiên.
async function loadLocalEnvFile() {
  let contents = '';
  try { contents = await fs.readFile(path.join(ROOT, '.env'), 'utf8'); }
  catch { return; }
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    process.env[match[1]] = value;
  }
}
await loadLocalEnvFile();

const PUBLIC = path.join(ROOT, 'public');
const STORAGE = path.join(ROOT, 'storage', 'saves');
const PORT = Number(process.env.PORT || 3000);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const json = (res, status, body) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(JSON.stringify(body));
};

async function readBody(req, limit = 1_000_000) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > limit) throw new Error('Dữ liệu gửi lên vượt quá giới hạn cho phép.');
  }
  return body ? JSON.parse(body) : {};
}

function safeSaveId(value) {
  return /^[a-zA-Z0-9_-]{1,64}$/.test(value || '') ? value : null;
}

async function providerRequest(endpoint, params = {}) {
  const key = process.env.API_FOOTBALL_KEY;
  if (!key) return { unavailable: true };
  const url = new URL(`https://v3.football.api-sports.io/${endpoint}`);
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') url.searchParams.set(k, String(v));
  let response;
  try {
    response = await fetch(url, {
      headers: { 'x-apisports-key': key },
      signal: AbortSignal.timeout(12000)
    });
  } catch {
    throw new Error('Không thể kết nối nguồn dữ liệu bóng đá. Hãy kiểm tra mạng máy chủ và trạng thái nhà cung cấp.');
  }
  if (!response.ok) throw new Error(`Nguồn dữ liệu bóng đá trả về mã ${response.status}.`);
  let payload;
  try { payload = await response.json(); }
  catch { throw new Error('Nguồn dữ liệu bóng đá trả về nội dung không hợp lệ.'); }
  if (payload.errors && Object.keys(payload.errors).length) throw new Error('Nguồn dữ liệu báo lỗi. Hãy kiểm tra gói dịch vụ và tham số truy vấn.');
  return payload;
}

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
  const anonKey = (process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || '').trim();
  return { url, anonKey, configured: Boolean(url && anonKey) };
}

function getR2Config() {
  const accountId = (process.env.R2_ACCOUNT_ID || '').trim();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || '').trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || '').trim();
  const bucket = (process.env.R2_BUCKET_NAME || '').trim();
  return { accountId, accessKeyId, secretAccessKey, bucket, configured: Boolean(accountId && accessKeyId && secretAccessKey && bucket) };
}

async function authenticateSupabaseRequest(req) {
  const { url, anonKey, configured } = getSupabaseConfig();
  if (!configured) return { error: 'Chưa cấu hình dịch vụ tài khoản Supabase trên máy chủ.', status: 503 };
  const authorization = req.headers.authorization || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
  if (!token || token.length > 8192) return { error: 'Bạn cần đăng nhập để thực hiện thao tác này.', status: 401 };
  let response;
  try {
    response = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(10000)
    });
  } catch {
    return { error: 'Không thể xác minh tài khoản lúc này. Hãy thử lại sau.', status: 503 };
  }
  if (!response.ok) return { error: 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.', status: 401 };
  const user = await response.json().catch(() => null);
  if (!user?.id) return { error: 'Không thể xác minh tài khoản.', status: 401 };
  return { user, token };
}

let r2ClientPromise;
async function getR2Client() {
  const config = getR2Config();
  if (!config.configured) throw new Error('Chưa cấu hình kho sao lưu Cloudflare R2.');
  if (!r2ClientPromise) {
    r2ClientPromise = import('@aws-sdk/client-s3').then((module) => ({
      client: new module.S3Client({
        region: 'auto',
        endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
        credentials: { accessKeyId: config.accessKeyId, secretAccessKey: config.secretAccessKey },
        forcePathStyle: true
      }),
      commands: module
    }));
  }
  return { ...(await r2ClientPromise), config };
}

async function streamToText(body) {
  if (!body) return '';
  if (typeof body.transformToString === 'function') return body.transformToString();
  const chunks = [];
  for await (const chunk of body) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks).toString('utf8');
}

function mapProviderStatus() {
  return {
    configured: Boolean(process.env.API_FOOTBALL_KEY),
    provider: 'API-Football/API-Sports',
    note: process.env.API_FOOTBALL_KEY
      ? 'Đã cấu hình khóa trên máy chủ. Phạm vi dữ liệu còn phụ thuộc gói dịch vụ và quyền sử dụng.'
      : 'Chưa cấu hình khóa API. Ứng dụng không tự tạo dữ liệu bóng đá thực tế.'
  };
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(url.pathname);

    if (req.method === 'GET' && pathname === '/locales/vi.json') {
      const content = await fs.readFile(path.join(ROOT, 'locales', 'vi.json'));
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      return res.end(content);
    }

    if (req.method === 'GET' && pathname === '/api/status') {
      return json(res, 200, { ok: true, ten: 'TransferHub', api: mapProviderStatus(), phienBan: '0.2.0' });
    }

    if (req.method === 'GET' && pathname === '/api/config') {
      const supabase = getSupabaseConfig();
      const r2 = getR2Config();
      return json(res, 200, { supabase: { configured: supabase.configured, url: supabase.url, anonKey: supabase.anonKey }, backup: { configured: r2.configured } });
    }

    if (req.method === 'GET' && pathname === '/api/players') {
      const file = path.join(ROOT, 'data', 'players.json');
      const players = JSON.parse(await fs.readFile(file, 'utf8'));
      const search = (url.searchParams.get('q') || '').trim().toLocaleLowerCase('vi');
      const filtered = search ? players.filter(p => `${p.name} ${p.nationality} ${p.position} ${p.era}`.toLocaleLowerCase('vi').includes(search)) : players;
      return json(res, 200, { data: filtered, source: 'Danh sách định danh sơ bộ; chưa đồng bộ hồ sơ và thống kê từ nhà cung cấp.' });
    }

    if (req.method === 'GET' && pathname === '/api/provider/status') {
      return json(res, 200, mapProviderStatus());
    }

    if (req.method === 'GET' && pathname === '/api/provider/leagues') {
      if (!process.env.API_FOOTBALL_KEY) return json(res, 503, { message: 'Chưa kết nối nguồn dữ liệu bóng đá. Hãy cấu hình khóa API_FOOTBALL_KEY trên máy chủ.' });
      const payload = await providerRequest('leagues', { season: url.searchParams.get('season') || '2026' });
      const data = (payload.response || []).map(item => ({
        id: item.league?.id,
        name: item.league?.name || 'Tên giải đấu chưa có dữ liệu',
        country: mapCountry(item.country?.name),
        type: item.league?.type === 'League' ? 'Giải vô địch' : item.league?.type === 'Cup' ? 'Cúp' : 'Chưa phân loại',
        logo: item.league?.logo || null,
        seasons: (item.seasons || []).map(s => ({ year: s.year, current: Boolean(s.current) }))
      }));
      return json(res, 200, { data, source: 'API-Football/API-Sports', updatedAt: new Date().toISOString() });
    }

    if (req.method === 'GET' && pathname === '/api/provider/teams') {
      if (!process.env.API_FOOTBALL_KEY) return json(res, 503, { message: 'Chưa kết nối nguồn dữ liệu bóng đá. Hãy cấu hình khóa API_FOOTBALL_KEY trên máy chủ.' });
      const payload = await providerRequest('teams', {
        league: url.searchParams.get('league'), season: url.searchParams.get('season') || '2026'
      });
      const data = (payload.response || []).map(item => ({
        id: item.team?.id, name: item.team?.name || 'Tên câu lạc bộ chưa có dữ liệu',
        country: mapCountry(item.team?.country), founded: item.team?.founded || null,
        national: Boolean(item.team?.national), logo: item.team?.logo || null
      }));
      return json(res, 200, { data, source: 'API-Football/API-Sports', updatedAt: new Date().toISOString() });
    }

    if (req.method === 'GET' && pathname === '/api/provider/players') {
      if (!process.env.API_FOOTBALL_KEY) return json(res, 503, { message: 'Chưa kết nối nguồn dữ liệu bóng đá. Hãy cấu hình khóa API_FOOTBALL_KEY trên máy chủ.' });
      const payload = await providerRequest('players', {
        team: url.searchParams.get('team'), season: url.searchParams.get('season') || '2026', page: url.searchParams.get('page') || '1'
      });
      const data = (payload.response || []).map(item => ({
        id: item.player?.id, name: item.player?.name || 'Tên cầu thủ chưa có dữ liệu',
        nationality: mapCountry(item.player?.nationality),
        birthDate: item.player?.birth?.date || null,
        age: item.player?.age ?? null,
        photo: item.player?.photo || null,
        position: mapPosition(item.statistics?.[0]?.games?.position),
        team: item.statistics?.[0]?.team?.name || 'Chưa xác định câu lạc bộ'
      }));
      return json(res, 200, { data, source: 'API-Football/API-Sports', updatedAt: new Date().toISOString() });
    }

    if (pathname === '/api/backups' && req.method === 'POST') {
      const auth = await authenticateSupabaseRequest(req);
      if (auth.error) return json(res, auth.status, { message: auth.error });
      const r2 = getR2Config();
      if (!r2.configured) return json(res, 503, { message: 'Chưa cấu hình kho sao lưu Cloudflare R2.' });
      const body = await readBody(req, 6_000_000);
      const saveId = safeSaveId(body.saveId);
      if (!saveId || !body.data || typeof body.data !== 'object') return json(res, 400, { message: 'Dữ liệu sao lưu không hợp lệ.' });
      const { client, commands, config } = await getR2Client();
      const prefix = `backups/${auth.user.id}/${saveId}/`;
      let existing;
      try {
        existing = await client.send(new commands.ListObjectsV2Command({ Bucket: config.bucket, Prefix: prefix, MaxKeys: 1000 }));
      } catch { return json(res, 502, { message: 'Không thể kiểm tra các bản sao cũ trong kho Cloudflare R2.' }); }
      const objects = (existing.Contents || []).filter(item => item.Key);
      const newest = objects.reduce((latest, item) => !latest || new Date(item.LastModified || 0) > new Date(latest.LastModified || 0) ? item : latest, null);
      if (!body.force && newest?.LastModified && Date.now() - new Date(newest.LastModified).getTime() < 24 * 60 * 60 * 1000) {
        return json(res, 200, { ok: true, skipped: true, key: newest.Key, createdAt: newest.LastModified, message: 'Bản sao tự động gần nhất vẫn còn trong thời hạn 24 giờ.' });
      }
      const timestamp = new Date().toISOString();
      const key = `${prefix}${timestamp.replace(/[:.]/g, '-')}.json`;
      const backup = { version: 1, userId: auth.user.id, saveId, saveName: String(body.saveName || 'Sự nghiệp mới').slice(0, 80), createdAt: timestamp, data: body.data };
      try {
        await client.send(new commands.PutObjectCommand({
          Bucket: config.bucket, Key: key, Body: JSON.stringify(backup), ContentType: 'application/json; charset=utf-8',
          Metadata: { owner: auth.user.id, saveid: saveId }
        }));
      } catch { return json(res, 502, { message: 'Không thể ghi bản sao vào kho Cloudflare R2. Hãy kiểm tra tên bucket và quyền của khóa truy cập.' }); }
      // Giới hạn 30 phiên bản cho mỗi ô lưu để tránh tăng dung lượng không kiểm soát.
      const retained = [...objects, { Key: key, LastModified: new Date(timestamp) }]
        .sort((a, b) => new Date(b.LastModified || 0) - new Date(a.LastModified || 0));
      const obsolete = retained.slice(30).map(item => ({ Key: item.Key }));
      if (obsolete.length) {
        try { await client.send(new commands.DeleteObjectsCommand({ Bucket: config.bucket, Delete: { Objects: obsolete, Quiet: true } })); }
        catch { /* Giữ bản sao mới; dọn dẹp cũ có thể thử lại ở lần sao lưu kế tiếp. */ }
      }
      return json(res, 201, { ok: true, key, createdAt: timestamp, message: 'Đã tạo bản sao dự phòng trên kho lưu trữ độc lập.' });
    }

    if (pathname === '/api/backups' && req.method === 'GET') {
      const auth = await authenticateSupabaseRequest(req);
      if (auth.error) return json(res, auth.status, { message: auth.error });
      if (!getR2Config().configured) return json(res, 503, { message: 'Chưa cấu hình kho sao lưu Cloudflare R2.' });
      const saveId = safeSaveId(url.searchParams.get('saveId'));
      if (!saveId) return json(res, 400, { message: 'Mã sự nghiệp không hợp lệ.' });
      const { client, commands, config } = await getR2Client();
      const prefix = `backups/${auth.user.id}/${saveId}/`;
      let result;
      try { result = await client.send(new commands.ListObjectsV2Command({ Bucket: config.bucket, Prefix: prefix, MaxKeys: 50 })); }
      catch { return json(res, 502, { message: 'Không thể đọc danh sách bản sao từ kho Cloudflare R2.' }); }
      const backups = (result.Contents || []).map(item => ({ key: item.Key, createdAt: item.LastModified?.toISOString() || null, size: item.Size || 0 }))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      return json(res, 200, { backups });
    }

    if (pathname === '/api/backups/restore' && req.method === 'POST') {
      const auth = await authenticateSupabaseRequest(req);
      if (auth.error) return json(res, auth.status, { message: auth.error });
      if (!getR2Config().configured) return json(res, 503, { message: 'Chưa cấu hình kho sao lưu Cloudflare R2.' });
      const body = await readBody(req, 100_000);
      const key = String(body.key || '');
      const allowedPrefix = `backups/${auth.user.id}/`;
      if (!key.startsWith(allowedPrefix) || key.includes('..') || key.length > 512) return json(res, 403, { message: 'Không được phép truy cập bản sao lưu này.' });
      const { client, commands, config } = await getR2Client();
      let result;
      try { result = await client.send(new commands.GetObjectCommand({ Bucket: config.bucket, Key: key })); }
      catch { return json(res, 404, { message: 'Không tìm thấy bản sao dự phòng trong kho lưu trữ.' }); }
      let backup;
      try { backup = JSON.parse(await streamToText(result.Body)); }
      catch { return json(res, 422, { message: 'Tệp sao lưu bị lỗi hoặc không đúng định dạng.' }); }
      if (backup.userId !== auth.user.id || !backup.data || typeof backup.data !== 'object') return json(res, 403, { message: 'Bản sao lưu không thuộc tài khoản này hoặc không hợp lệ.' });
      return json(res, 200, { backup });
    }

    if (req.method === 'GET' && pathname === '/api/saves') {
      if (process.env.NODE_ENV === 'production') return json(res, 410, { message: 'Bản lưu cũ đã được thay bằng lưu trữ theo tài khoản. Hãy đăng nhập để sử dụng.' });
      const id = safeSaveId(url.searchParams.get('id'));
      if (!id) return json(res, 400, { message: 'Mã bản lưu không hợp lệ.' });
      try {
        const content = await fs.readFile(path.join(STORAGE, `${id}.json`), 'utf8');
        return json(res, 200, { id, data: JSON.parse(content) });
      } catch {
        return json(res, 404, { message: 'Chưa tìm thấy bản lưu trên máy chủ.' });
      }
    }

    if (req.method === 'POST' && pathname === '/api/saves') {
      if (process.env.NODE_ENV === 'production') return json(res, 410, { message: 'Bản lưu cũ đã được thay bằng lưu trữ theo tài khoản. Hãy đăng nhập để sử dụng.' });
      const body = await readBody(req);
      const id = safeSaveId(body.id) || randomUUID();
      if (!body.data || typeof body.data !== 'object') return json(res, 400, { message: 'Dữ liệu bản lưu không hợp lệ.' });
      await fs.mkdir(STORAGE, { recursive: true });
      await fs.writeFile(path.join(STORAGE, `${id}.json`), JSON.stringify(body.data, null, 2), 'utf8');
      return json(res, 200, { id, message: 'Đã lưu bản sự nghiệp trên máy chủ.' });
    }

    if (req.method === 'GET' && pathname.startsWith('/api/')) {
      return json(res, 404, { message: 'Không tìm thấy chức năng máy chủ này.' });
    }

    const requested = pathname === '/' ? '/index.html' : pathname;
    const normalized = path.normalize(requested).replace(/^([/\\])+/, '');
    const filePath = path.join(PUBLIC, normalized);
    if (!filePath.startsWith(PUBLIC + path.sep) && filePath !== path.join(PUBLIC, 'index.html')) {
      res.writeHead(403); return res.end('Không được phép truy cập.');
    }
    try {
      const content = await fs.readFile(filePath);
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin'
      });
      return res.end(content);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Không tìm thấy trang.');
    }
  } catch (error) {
    const rawMessage = String(error?.message || '');
    const message = error?.name === 'SyntaxError' ? 'Dữ liệu gửi lên không đúng định dạng.' : (/[^\x00-\x7F]/.test(rawMessage) ? rawMessage : 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.');
    if (!res.headersSent) json(res, 500, { message });
    else res.end();
  }
});

function mapCountry(value) {
  if (!value) return 'Chưa có dữ liệu quốc tịch';
  const map = {
    'Argentina':'Argentina','Brazil':'Brazil','France':'Pháp','Germany':'Đức','Spain':'Tây Ban Nha',
    'England':'Anh','Portugal':'Bồ Đào Nha','Netherlands':'Hà Lan','Italy':'Ý','Belgium':'Bỉ',
    'Croatia':'Croatia','Norway':'Na Uy','Denmark':'Đan Mạch','Sweden':'Thụy Điển','Switzerland':'Thụy Sĩ',
    'Poland':'Ba Lan','Serbia':'Serbia','Uruguay':'Uruguay','Colombia':'Colombia','Mexico':'Mexico',
    'United States':'Hoa Kỳ','Japan':'Nhật Bản','Korea Republic':'Hàn Quốc','South Korea':'Hàn Quốc',
    'Australia':'Australia','Canada':'Canada','Cameroon':'Cameroon','Senegal':'Senegal','Morocco':'Ma-rốc',
    'Egypt':'Ai Cập','Nigeria':'Nigeria','Ghana':'Ghana','Ivory Coast':'Bờ Biển Ngà',
    'Turkey':'Thổ Nhĩ Kỳ','Türkiye':'Thổ Nhĩ Kỳ','Ukraine':'Ukraina','Russia':'Nga','Scotland':'Scotland',
    'Wales':'Xứ Wales','Republic of Ireland':'Ireland','Northern Ireland':'Bắc Ireland','Czech Republic':'Cộng hòa Séc',
    'Czechia':'Cộng hòa Séc','Hungary':'Hungary','Romania':'Romania','Slovakia':'Slovakia','Greece':'Hy Lạp',
    'Chile':'Chile','Peru':'Peru','Ecuador':'Ecuador','Paraguay':'Paraguay','Venezuela':'Venezuela',
    'China':'Trung Quốc','Vietnam':'Việt Nam','Thailand':'Thái Lan','Indonesia':'Indonesia','Iran':'Iran',
    'Saudi Arabia':'Ả Rập Xê Út','Qatar':'Qatar','United Arab Emirates':'Các Tiểu vương quốc Ả Rập Thống nhất'
  };
  return map[value] || 'Chưa có bản dịch quốc gia';
}

function mapPosition(value) {
  const map = {
    Goalkeeper: 'Thủ môn', Defender: 'Hậu vệ', Midfielder: 'Tiền vệ', Attacker: 'Tiền đạo'
  };
  return map[value] || 'Chưa xác minh vị trí';
}

async function loadLocalEnvironment() {
  try {
    const raw = await fs.readFile(path.join(ROOT, '.env'), 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!match || match[1].startsWith('#') || process.env[match[1]]) continue;
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    }
  } catch { /* Tệp cấu hình cục bộ là tùy chọn. */ }
}

await loadLocalEnvironment();
server.listen(PORT, '0.0.0.0', () => {
  console.log(`TransferHub đang chạy tại cổng ${PORT}`);
});
