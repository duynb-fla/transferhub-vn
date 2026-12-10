import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const locale = JSON.parse(await fs.readFile(path.join(root, 'locales/vi.json'), 'utf8'));
const required = [
  ['common.overview','Tổng quan'],['common.club','Quản lý câu lạc bộ'],['common.players','Hồ sơ cầu thủ'],
  ['common.transfers','Thị trường chuyển nhượng'],['common.matches','Trận đấu'],
  ['common.fixtures','Lịch & giải đấu'],['common.career','Chế độ sự nghiệp'],
  ['common.academy','Học viện bóng đá'],['common.scouting','Tuyển trạch'],
  ['common.stadium','Sân vận động'],['common.legends','Chuyển nhượng huyền thoại'],
  ['common.legendaryClub','Xây dựng CLB toàn huyền thoại'],['terms.primeVersion','Phiên bản đỉnh cao']
];
let errors = [];
for (const [key, expected] of required) {
  const value = key.split('.').reduce((o,k)=>o?.[k], locale);
  if (value !== expected) errors.push(`Thiếu hoặc sai bản dịch ${key}: ${String(value)}`);
}
const html = await fs.readFile(path.join(root,'public/index.html'),'utf8');
if (!html.includes('<html lang="vi">')) errors.push('Trang chính chưa khai báo ngôn ngữ tiếng Việt.');
const js = await fs.readFile(path.join(root,'public/app.js'),'utf8');
const forbidden = [
  /Transfer Market/, /\bSquad\b/, /\bTactics\b/, /\bFormation\b/,
  /Player Profile/, /\bContract\b/, /\bWage\b/, /Transfer Fee/,
  /\bFixtures\b/, /\bStandings\b/, /\bScouting\b/, /Youth Academy/,
  /\bStadium\b/, /\bFitness\b/, /\bInjury\b/, /\bSuspension\b/,
  /Career Mode/, /Legendary Transfer/, /Legendary Club/, /Prime Version/,
  /\bContinue\b/, /\bSettings\b/, /\bSearch\b/, /\bSave\b/, /\bLoad\b/
];
for (const pattern of forbidden) if (pattern.test(js)) errors.push(`Phát hiện thuật ngữ giao diện tiếng Anh chưa Việt hóa: ${pattern}`);
if (errors.length) {
  console.error('KIỂM TRA BẢN ĐỊA HÓA KHÔNG ĐẠT');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log('ĐẠT: Các khóa từ điển bắt buộc có bản dịch tiếng Việt; trang khai báo vi; không phát hiện các nhãn tiếng Anh thường gặp trong mã giao diện.');
console.log('Lưu ý: Đây là kiểm tra tĩnh cơ bản. Cần kiểm thử trình duyệt toàn bộ nội dung động và dữ liệu API trước khi phát hành chính thức.');
