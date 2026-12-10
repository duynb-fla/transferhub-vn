import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = 4200 + Math.floor(Math.random() * 800);
const base = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, ['server.js'], {
  cwd: root,
  env: { ...process.env, PORT: String(port), NODE_ENV: 'test', API_FOOTBALL_KEY: '' },
  stdio: ['ignore', 'pipe', 'pipe']
});
let output = '';
child.stdout.on('data', chunk => output += chunk.toString());
child.stderr.on('data', chunk => output += chunk.toString());

async function waitForServer() {
  for (let i=0;i<40;i++) {
    if (child.exitCode !== null) throw new Error(`Máy chủ dừng sớm: ${output}`);
    try { const response=await fetch(`${base}/api/status`); if(response.ok) return; } catch {}
    await delay(200);
  }
  throw new Error(`Máy chủ không khởi động kịp: ${output}`);
}

let saveId;
try {
  await waitForServer();
  const home = await fetch(base);
  assert.equal(home.status, 200, 'Trang chính phải trả về mã 200');
  assert.match(await home.text(), /lang="vi"/, 'Trang chính phải khai báo tiếng Việt');

  const configResponse = await fetch(`${base}/api/config`);
  assert.equal(configResponse.status, 200, 'Cấu hình công khai phải có thể đọc');
  const configBody = await configResponse.json();
  assert.equal(configBody.supabase.configured, false, 'Không được bật tài khoản khi chưa cấu hình');
  assert.equal(configBody.supabase.anonKey, '', 'Không được trả về khóa nếu chưa cấu hình');
  assert.equal(configBody.backup.configured, false, 'Không được bật sao lưu khi chưa cấu hình R2');

  const locale = await fetch(`${base}/locales/vi.json`);
  assert.equal(locale.status, 200, 'Từ điển tiếng Việt phải truy cập được');
  const localeBody = await locale.json();
  assert.equal(localeBody.common.overview, 'Tổng quan');

  const playerResponse = await fetch(`${base}/api/players?q=Messi`);
  assert.equal(playerResponse.status, 200);
  const playerBody = await playerResponse.json();
  assert.equal(playerBody.data[0].name, 'Lionel Messi');

  const backupWithoutAuth = await fetch(`${base}/api/backups`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({saveId:randomUUID(),data:{}}) });
  assert.equal(backupWithoutAuth.status, 503, 'Sao lưu phải từ chối khi Supabase chưa được cấu hình');

  const provider = await fetch(`${base}/api/provider/leagues`);
  assert.equal(provider.status, 503, 'Không có khóa API thì không được giả lập dữ liệu thực');
  const providerBody = await provider.json();
  assert.match(providerBody.message, /Chưa kết nối nguồn dữ liệu/);

  const saved = await fetch(`${base}/api/saves`, {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({data:{ten:'Bản kiểm thử',ngay:'2026-12-10'}})
  });
  assert.equal(saved.status, 200);
  const savedBody = await saved.json(); saveId = savedBody.id;
  const loaded = await fetch(`${base}/api/saves?id=${encodeURIComponent(saveId)}`);
  assert.equal(loaded.status, 200);
  const loadedBody = await loaded.json();
  assert.equal(loadedBody.data.ten, 'Bản kiểm thử');

  console.log('ĐẠT: Trang chính, từ điển tiếng Việt, tìm kiếm cầu thủ, cấu hình lưu trữ, chặn sao lưu khi chưa xác thực, kiểm soát API khi thiếu khóa và lưu/tải cục bộ.');
} finally {
  child.kill('SIGTERM');
  if (saveId) await fs.rm(path.join(root,'storage','saves',`${saveId}.json`),{force:true}).catch(()=>{});
}
