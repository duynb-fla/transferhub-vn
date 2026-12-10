const NAV = [
  { id:'overview', labelKey:'overview', label:'Tổng quan', icon:'▦', group:'ĐIỀU HÀNH' },
  { id:'club', labelKey:'club', label:'Quản lý câu lạc bộ', icon:'♜' },
  { id:'national', labelKey:'national', label:'Đội tuyển quốc gia', icon:'⚑' },
  { id:'players', labelKey:'players', label:'Hồ sơ cầu thủ', icon:'♟' },
  { id:'transfers', labelKey:'transfers', label:'Thị trường chuyển nhượng', icon:'⇄', tag:'MUA / BÁN' },
  { id:'tactics', labelKey:'tactics', label:'Đội hình & chiến thuật', icon:'⚽' },
  { id:'matches', labelKey:'matches', label:'Trận đấu', icon:'◉' },
  { id:'fixtures', labelKey:'fixtures', label:'Lịch & giải đấu', icon:'▤' },
  { id:'career', labelKey:'career', label:'Chế độ sự nghiệp', icon:'◷' },
  { id:'academy', labelKey:'academy', label:'Học viện bóng đá', icon:'⌂' },
  { id:'scouting', labelKey:'scouting', label:'Tuyển trạch', icon:'⌕' },
  { id:'stadium', labelKey:'stadium', label:'Sân vận động', icon:'▥' },
  { id:'finance', labelKey:'finance', label:'Tài chính & hợp đồng', icon:'◈' },
  { id:'awards', labelKey:'awards', label:'Giải thưởng', icon:'♛' },
  { id:'legends', labelKey:'legends', label:'Chuyển nhượng huyền thoại', icon:'✦', tag:'LỊCH SỬ' },
  { id:'legendaryClub', labelKey:'legendaryClub', label:'Xây dựng CLB toàn huyền thoại', icon:'✧', tag:'ĐẶC BIỆT' }
];

const TITLES = {
  overview:['BẢNG ĐIỀU KHIỂN','Tổng quan','Theo dõi toàn bộ hoạt động của câu lạc bộ trong một nơi.'],
  club:['TRUNG TÂM CÂU LẠC BỘ','Quản lý câu lạc bộ','Quản lý nhân sự, đội hình, ngân sách và định hướng phát triển đội bóng.'],
  national:['BÓNG ĐÁ QUỐC TẾ','Quản lý đội tuyển quốc gia','Triệu tập cầu thủ, thiết lập đội hình và theo dõi hành trình đội tuyển.'],
  players:['HỒ SƠ & DỮ LIỆU','Cơ sở dữ liệu cầu thủ','Tra cứu cầu thủ có thật. Hồ sơ và thống kê chưa xác minh sẽ được ghi rõ.'],
  transfers:['THỊ TRƯỜNG','Thị trường chuyển nhượng','Tìm kiếm, theo dõi mục tiêu và mô phỏng giao dịch trong sự nghiệp của bạn.'],
  tactics:['PHÒNG CHIẾN THUẬT','Đội hình & chiến thuật','Sắp xếp vị trí, chọn sơ đồ và thiết lập cách vận hành đội bóng.'],
  matches:['SÂN CỎ','Trung tâm trận đấu','Theo dõi diễn biến mô phỏng 2D và điều chỉnh lối chơi trong trận.'],
  fixtures:['LỊCH THI ĐẤU','Lịch & giải đấu','Theo dõi lịch, kết quả mô phỏng và bảng xếp hạng mùa giải.'],
  career:['HÀNH TRÌNH DÀI HẠN','Chế độ sự nghiệp','Điều khiển thời gian, lưu tiến trình và xây dựng câu lạc bộ qua nhiều mùa.'],
  academy:['ĐÀO TẠO','Học viện bóng đá','Theo dõi cầu thủ trẻ có dữ liệu xác minh và lộ trình phát triển.'],
  scouting:['MẠNG LƯỚI TÌM KIẾM','Đội ngũ tuyển trạch','Thiết lập nhiệm vụ tìm kiếm theo quốc gia, vị trí, tuổi và ngân sách.'],
  stadium:['CƠ SỞ VẬT CHẤT','Sân vận động','Nâng cấp sức chứa, cơ sở vật chất và nguồn thu của câu lạc bộ.'],
  finance:['QUẢN TRỊ NGÂN SÁCH','Tài chính & hợp đồng','Theo dõi ngân sách trò chơi, quỹ lương và các cam kết hợp đồng.'],
  awards:['VỊ THẾ & DANH HIỆU','Giải thưởng','Các giải thưởng trong sự nghiệp được tính từ thành tích mô phỏng.'],
  legends:['KHO DỮ LIỆU LỊCH SỬ','Chuyển nhượng huyền thoại','Khám phá cầu thủ nam qua các thời kỳ và đưa phiên bản đỉnh cao vào đội hình mô phỏng.'],
  legendaryClub:['DỰ ÁN ĐỘI BÓNG TRONG MƠ','Xây dựng câu lạc bộ toàn huyền thoại','Tự thành lập đội bóng, chiêu mộ huyền thoại và đối đầu với các câu lạc bộ hiện đại.'],
  settings:['THIẾT LẬP HỆ THỐNG','Cài đặt','Quản lý kết nối dữ liệu, ngôn ngữ, bản lưu và trạng thái dự án.']
};

const formations = {
  '4-3-3':[
    ['LW',16,18],['ST',50,12],['RW',84,18],['CM',35,39],['CM',65,39],['CDM',50,54],['LB',13,65],['LCB',38,73],['RCB',62,73],['RB',87,65],['GK',50,91]
  ],
  '4-2-3-1':[
    ['LW',16,22],['AM',50,30],['RW',84,22],['CDM',38,49],['CDM',62,49],['LB',13,68],['LCB',38,75],['RCB',62,75],['RB',87,68],['ST',50,12],['GK',50,91]
  ],
  '4-4-2':[
    ['ST',38,13],['ST',62,13],['LM',13,40],['CM',38,44],['CM',62,44],['RM',87,40],['LB',13,69],['LCB',38,74],['RCB',62,74],['RB',87,69],['GK',50,91]
  ],
  '3-5-2':[
    ['ST',38,13],['ST',62,13],['LM',12,42],['CM',32,47],['CDM',50,55],['CM',68,47],['RM',88,42],['LCB',25,75],['CB',50,78],['RCB',75,75],['GK',50,91]
  ],
  '3-4-3':[
    ['LW',15,18],['ST',50,12],['RW',85,18],['LM',15,46],['CM',39,48],['CM',61,48],['RM',85,46],['LCB',25,75],['CB',50,78],['RCB',75,75],['GK',50,91]
  ],
  '4-1-4-1':[
    ['ST',50,12],['LM',15,34],['CM',38,39],['CM',62,39],['RM',85,34],['CDM',50,57],['LB',13,70],['LCB',38,75],['RCB',62,75],['RB',87,70],['GK',50,91]
  ]
};
const positionNames = {ST:'Tiền đạo cắm',CF:'Tiền đạo lùi',SS:'Hộ công',LW:'Tiền đạo cánh trái',RW:'Tiền đạo cánh phải',AM:'Tiền vệ tấn công',LM:'Tiền vệ trái',RM:'Tiền vệ phải',CM:'Tiền vệ trung tâm',CDM:'Tiền vệ phòng ngự',LB:'Hậu vệ trái',LCB:'Trung vệ lệch trái',RCB:'Trung vệ lệch phải',RB:'Hậu vệ phải',GK:'Thủ môn',CB:'Trung vệ'};
const tacticalRoles = ['Tiền đạo săn bàn','Tiền đạo mục tiêu','Tiền đạo hoạt động cao','Tiền đạo pressing','Tiền đạo toàn diện','Số 9 ảo','Tiền đạo lùi sâu','Hộ công xâm nhập','Hộ công tự do','Tiền đạo cánh bám biên','Tiền đạo cánh nghịch chân','Tiền đạo cắt vào trong','Tiền đạo cánh săn khoảng trống','Tiền đạo cánh kiến thiết','Tiền vệ kiến thiết tấn công','Tiền vệ tấn công','Tiền vệ kiến thiết tự do','Tiền vệ cánh','Tiền vệ cánh bó vào hỗ trợ','Tiền vệ cánh phòng ngự','Tiền vệ con thoi','Tiền vệ kiến thiết lùi sâu','Tiền vệ lệch cánh','Tiền vệ thu hồi bóng','Tiền vệ con thoi lệch','Tiền vệ mỏ neo','Tiền vệ đánh chặn','Tiền vệ kiến thiết lùi sâu tự do','Tiền vệ lùi thành trung vệ','Hậu vệ biên','Hậu vệ biên dâng cao','Hậu vệ biên bó vào','Hậu vệ biên an toàn','Trung vệ triển khai bóng','Trung vệ dập','Trung vệ bọc lót','Trung vệ lệch biên','Trung vệ phá bóng an toàn','Thủ môn','Thủ môn quét'];
const positionShort = {ST:'TĐ',CF:'TĐL',SS:'HC',LW:'TCT',RW:'TPH',AM:'TVC',LM:'TVT',RM:'TVP',CM:'TTV',CDM:'TVPN',LB:'HVT',LCB:'TVCB',RCB:'TVCP',RB:'HVP',GK:'TM',CB:'TV'};
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const money = n => new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND',maximumFractionDigits:0}).format(n);
const compactMoney = n => n>=1e9 ? `${(n/1e9).toFixed(1).replace('.',',')} tỷ ₫` : `${Math.round(n/1e6).toLocaleString('vi-VN')} triệu ₫`;
const dateVi = d => new Intl.DateTimeFormat('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(`${d}T12:00:00`));
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initials = value => String(value||'?').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();
const uid = () => Math.random().toString(36).slice(2,10);

const defaultState = () => ({
  version:1,
  club:{name:'Câu lạc bộ của bạn',country:'Việt Nam',league:'Chưa chọn giải đấu',stadium:'Sân vận động của bạn',capacity:20000,level:1,formation:'4-3-3',style:'Kiểm soát bóng',budget:500000000000,wage:12000000000,crest:'TH'},
  national:{team:'Việt Nam',captain:'Chưa chọn',squad:[],formation:'4-3-3'},
  squad:[],
  playerRoles:{},
  career:{season:'2026–2027',date:'2026-07-01',paused:false,speed:1,day:1,week:1,seasonNumber:1},
  finance:{income:0,expense:0,transferSpend:0,wageSpend:0},
  stadium:{capacity:20000,level:1,roof:1,pitch:1,lights:1,vip:0,medical:1,training:1},
  scouting:[],academy:[],
  legacyClub:{created:false,name:'Câu lạc bộ huyền thoại',country:'Việt Nam',league:'Giải đấu đặc biệt',stadium:'Thánh địa huyền thoại',budget:1000000000000,squad:[],primePlayers:{},formation:'4-3-3',color:'#c99d45',awayColor:'#f4f4f4',emblem:'✦'},
  activeTeam:'club',
  match:{home:0,away:0,minute:0,started:false,finished:false,events:[],possession:50,shots:0,onTarget:0},
  results:[],events:[{id:uid(),icon:'✦',title:'Chào mừng đến với TransferHub',detail:'Bản nền tảng mới đã sẵn sàng. Hãy tạo câu lạc bộ và bắt đầu sự nghiệp mô phỏng.',date:'01/07/2026',time:'Hôm nay'}],
  saveId:null,
  cloudSaveId:null,
  cloudSaveName:'Sự nghiệp mới',
  cloudOwnerId:null
});

let state = defaultState();
let players = [];
let activeRoute = 'overview';
let playerSearch = '';
let playerFilter = 'Tất cả';
let transferSearch = '';
let transferFilter = 'Tất cả';
let selectedOpponent = 'Real Madrid';
let providerStatus = {configured:false,note:'Chưa kết nối nguồn dữ liệu bóng đá.'};
let localeDictionary = {};
function translate(key, fallback=''){return key.split('.').reduce((value,part)=>value?.[part],localeDictionary) || fallback;}
let toastTimer;
let cloudConfig = { supabase: { configured:false }, backup: { configured:false } };
let cloudClient = null;
let cloudSession = null;
let cloudUser = null;
let cloudSaves = [];
let cloudBackups = [];
let cloudAutoSaveTimer = null;
let applyingCloudState = false;
let cloudSaveInProgress = false;

function loadLocal(){
  try{
    const raw=localStorage.getItem('transferhub-state-v1');
    if(raw){const parsed=JSON.parse(raw);state={...defaultState(),...parsed,club:{...defaultState().club,...parsed.club},career:{...defaultState().career,...parsed.career},stadium:{...defaultState().stadium,...parsed.stadium},legacyClub:{...defaultState().legacyClub,...parsed.legacyClub,primePlayers:{...defaultState().legacyClub.primePlayers,...parsed.legacyClub?.primePlayers}},match:{...defaultState().match,...parsed.match}};}
  }catch(error){console.warn('Không thể đọc bản lưu cục bộ',error);}
}
function saveLocal(show=true){
  try{
    localStorage.setItem('transferhub-state-v1',JSON.stringify(state));
    if(show)notify('Đã lưu tiến trình trên thiết bị này.');
    if(!applyingCloudState && !show) scheduleCloudAutosave();
  } catch(error){notify('Thiết bị không còn đủ dung lượng để lưu tiến trình.','error');}
}
function notify(message,type='success'){
  const node=document.createElement('div');node.className=`toast ${type==='error'?'error':''}`;node.textContent=message;$('#toast-region').append(node);
  clearTimeout(toastTimer);setTimeout(()=>node.remove(),3500);
}
function cloudErrorMessage(error, action='thực hiện thao tác này'){
  const raw=String(error?.message||'');
  console.error('Lỗi dịch vụ đám mây:',raw);
  if(/invalid login credentials/i.test(raw)) return 'Thư điện tử hoặc mật khẩu chưa chính xác.';
  if(/email not confirmed/i.test(raw)) return 'Tài khoản chưa xác nhận thư điện tử. Hãy mở thư xác nhận trước khi đăng nhập.';
  if(/already registered|user already exists/i.test(raw)) return 'Địa chỉ thư điện tử này đã có tài khoản. Hãy đăng nhập.';
  if(/password.*(weak|characters|length)|should be at least/i.test(raw)) return 'Mật khẩu chưa đáp ứng yêu cầu. Hãy dùng mật khẩu dài hơn.';
  if(/rate limit|too many requests/i.test(raw)) return 'Bạn thao tác quá nhanh. Hãy thử lại sau ít phút.';
  if(/Bạn đã dùng hết 10 ô lưu/i.test(raw)) return raw;
  if(/row-level security|permission denied|does not exist|schema cache/i.test(raw)) return 'Cơ sở dữ liệu chưa được thiết lập đúng. Hãy chạy tệp SQL thiết lập Supabase và kiểm tra chính sách bảo mật.';
  return `Không thể ${action}. Hãy kiểm tra kết nối và cấu hình dịch vụ, sau đó thử lại.`;
}
function logEvent(title,detail,icon='•'){
  state.events.unshift({id:uid(),title,detail,icon,date:dateVi(state.career.date),time:'Vừa cập nhật'});state.events=state.events.slice(0,18);
}
function navMarkup(){
  const primary=NAV.map(item=>`<button class="nav-link ${activeRoute===item.id?'active':''}" data-route="${item.id}"><span class="nav-icon">${item.icon}</span><span>${translate(`common.${item.labelKey}`,item.label)}</span>${item.tag?`<span class="nav-tag">${item.tag}</span>`:''}</button>`).join('');
  return primary;
}
function updateShell(){
  $('#main-nav').innerHTML=navMarkup();
  $('#sidebar-club-name').textContent=state.club.name;
  $('#sidebar-season').textContent=state.career.season;
  $('#top-season').textContent=`Mùa giải ${state.career.season}`;
  $('#breadcrumb-current').textContent=TITLES[activeRoute]?.[1]||'Tổng quan';
  $('#page-eyebrow').textContent=TITLES[activeRoute]?.[0]||'';
  $('#page-title').textContent=TITLES[activeRoute]?.[1]||'';
  $('#page-subtitle').textContent=TITLES[activeRoute]?.[2]||'';
  $('#footer-provider').textContent=providerStatus.configured?'Nguồn dữ liệu: đã cấu hình API, cần xác minh độ bao phủ':'Nguồn dữ liệu bóng đá: chưa kết nối';
  $('#heading-actions').innerHTML=activeRoute==='overview'?`<button class="button button-quiet" data-action="advance-day">◷ Tiến tới ngày tiếp theo</button><button class="button button-primary" data-route="matches">Xem trận đấu <span>↗</span></button>`:'';
}
function go(route){
  if(!TITLES[route])return;
  activeRoute=route;$('#sidebar').classList.remove('open');updateShell();renderPage();window.scrollTo({top:0,behavior:'smooth'});
}
function emptyState(icon,title,description){return `<div class="empty-state"><div class="empty-icon">${icon}</div><strong>${title}</strong><div style="margin-top:6px;line-height:1.6">${description}</div></div>`;}
function statCard(label,value,foot,icon,trend=''){
  return `<div class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${trend?`<span class="trend">${trend}</span>`:''}${foot}</div></div>`;
}
function playerRow(player,showActions=false){
  const added=state.squad.includes(player.id);
  return `<tr><td><div class="player-cell"><div class="player-avatar">${initials(player.name)}</div><div><strong>${esc(player.name)}</strong><small>${esc(player.nationality)} · ${esc(player.era)}</small></div></div></td><td>${esc(player.position)}</td><td><span class="tag tag-gray">${esc(player.era)}</span></td><td><span class="tag tag-amber">Chưa xác minh</span></td><td>${showActions?`<button class="button ${added?'button-quiet':'button-primary'} button-small" data-action="${added?'remove-player':'add-player'}" data-id="${player.id}">${added?'Đã trong đội':'Thêm vào đội'}</button>`:`<button class="text-link" data-action="player-detail" data-id="${player.id}">Xem hồ sơ ↗</button>`}</td></tr>`;
}
function dashboard(){
  const upcoming=state.career.date;
  const totalGames=state.results.length;
  const goals=state.results.reduce((sum,r)=>sum+r.home+r.away,0);
  const roster=state.squad.map(id=>players.find(p=>p.id===id)).filter(Boolean);
  const recent=state.events.slice(0,5);
  return `
    <div class="stats-grid">
      ${statCard('CẦU THỦ TRONG ĐỘI',String(roster.length).padStart(2,'0'),'Số cầu thủ đã đăng ký','♟')}
      ${statCard('NGÂN SÁCH MÔ PHỎNG',compactMoney(state.club.budget),'Ngân sách trong sự nghiệp','◈')}
      ${statCard('TRẬN ĐÃ MÔ PHỎNG',String(totalGames).padStart(2,'0'),'Kết quả do trò chơi tính toán','⚽')}
      ${statCard('BÀN THẮNG MÔ PHỎNG',String(goals).padStart(2,'0'),'Tổng bàn thắng trong bản lưu','⌁')}
    </div>
    <div class="dashboard-grid grid">
      <div>
        <div class="match-banner">
          <div class="match-banner-top"><span>TRẬN ĐẤU TIẾP THEO · MÔ PHỎNG</span><span class="tag tag-green">${state.match.started&&!state.match.finished?'Đang diễn ra':'Sẵn sàng'}</span></div>
          <div class="match-banner-content">
            <div class="team-block"><div class="team-badge">${initials(state.club.name)}</div><div><strong>${esc(state.club.name)}</strong><small>Sân nhà</small></div></div>
            <div class="match-score">${state.match.started?`${state.match.home} : ${state.match.away}`:'— : —'}</div>
            <div class="team-block"><div class="team-badge">${initials(selectedOpponent)}</div><div><strong>${esc(selectedOpponent)}</strong><small>Đối thủ tham chiếu</small></div></div>
          </div>
          <div class="match-banner-bottom"><small>${dateVi(upcoming)} · Mùa ${state.career.season}</small><button class="button button-primary button-small" data-route="matches">Vào trận đấu ↗</button></div>
        </div>
        <div class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Đội hình nổi bật</h3><div class="panel-subtitle">Danh sách do bạn đăng ký · chưa có chỉ số thực tế</div></div><button class="text-link" data-route="tactics">Quản lý đội hình ↗</button></div>
          ${roster.length?`<div class="table-wrap"><table><thead><tr><th>CẦU THỦ</th><th>VỊ TRÍ</th><th>GIAI ĐOẠN</th><th>TRẠNG THÁI</th></tr></thead><tbody>${roster.slice(0,5).map(p=>`<tr><td><div class="player-cell"><div class="player-avatar">${initials(p.name)}</div><div><strong>${esc(p.name)}</strong><small>${esc(p.nationality)}</small></div></div></td><td>${esc(p.position)}</td><td>${esc(p.era)}</td><td><span class="tag tag-amber">Chờ đồng bộ dữ liệu</span></td></tr>`).join('')}</tbody></table></div>`:emptyState('♟','Đội hình chưa có cầu thủ','Mở hồ sơ cầu thủ hoặc kho huyền thoại để đăng ký cầu thủ vào đội hình của bạn.')}
          <div style="margin-top:13px"><button class="button button-primary button-small" data-route="players">Khám phá cầu thủ</button></div>
        </div>
        <div class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Tiến trình mùa giải</h3><div class="panel-subtitle">Thời gian giả lập bên trong trò chơi</div></div><span class="tag tag-green">${state.career.season}</span></div>
          <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:8px"><div class="stat-tile"><small>NGÀY SỰ NGHIỆP</small><strong>${state.career.day}</strong></div><div class="stat-tile"><small>THỜI GIAN MÔ PHỎNG</small><strong>${dateVi(state.career.date)}</strong></div><div class="stat-tile"><small>TRẠNG THÁI</small><strong style="font-size:12px">${state.career.paused?'Tạm dừng':'Đang chạy'}</strong></div></div>
          <div style="display:flex;gap:8px;margin-top:13px"><button class="button button-primary button-small" data-action="advance-day">Tiến tới ngày tiếp theo</button><button class="button button-quiet button-small" data-route="career">Điều khiển sự nghiệp</button></div>
        </div>
      </div>
      <div>
        <div class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Dòng sự kiện</h3><div class="panel-subtitle">Nhật ký hoạt động trong bản lưu</div></div><span class="tag tag-gray">${state.events.length} sự kiện</span></div>
          <div class="event-list">${recent.map(e=>`<div class="event-item"><div class="event-dot">${e.icon}</div><div class="event-copy"><strong>${esc(e.title)}</strong><small>${esc(e.detail)}</small></div><span class="event-time">${esc(e.time)}</span></div>`).join('')||emptyState('◷','Chưa có sự kiện','Các hoạt động sẽ xuất hiện tại đây.')}</div>
        </div>
        <div class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Trạng thái dữ liệu</h3><div class="panel-subtitle">Phân biệt dữ liệu thực và dữ liệu mô phỏng</div></div><span class="tag ${providerStatus.configured?'tag-green':'tag-amber'}">${providerStatus.configured?'Đã cấu hình':'Chưa kết nối'}</span></div>
          <div class="data-line"><span>Nhà cung cấp</span><strong>API-Football / API-Sports</strong></div>
          <div class="data-line"><span>Khóa kết nối</span><strong>${providerStatus.configured?'Đã đặt trên máy chủ':'Chưa cấu hình'}</strong></div>
          <div class="data-line"><span>Ảnh và hồ sơ cầu thủ</span><strong>Chưa xác minh</strong></div>
          <div class="data-line"><span>Giá trị chuyển nhượng thực tế</span><strong>Chưa có dữ liệu</strong></div>
          <div class="notice notice-blue" style="margin-top:12px">${esc(providerStatus.note)} Các con số ngân sách và trận đấu trong bản nền tảng này là dữ liệu mô phỏng.</div>
          <button class="button button-quiet button-small" style="margin-top:12px" data-route="settings">Cài đặt nguồn dữ liệu</button>
        </div>
        <div class="panel">
          <div class="panel-header"><h3 class="panel-title">Truy cập nhanh</h3></div>
          <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">
            <button class="feature-card" style="text-align:left;border-style:dashed" data-route="legendaryClub"><span class="feature-icon">✦</span><strong>CLB toàn huyền thoại</strong><p>Tạo đội bóng trong mơ</p></button>
            <button class="feature-card" style="text-align:left;border-style:dashed" data-route="transfers"><span class="feature-icon">⇄</span><strong>Chuyển nhượng</strong><p>Tìm kiếm mục tiêu</p></button>
          </div>
        </div>
      </div>
    </div>`;
}
function clubPage(){
  return `<div class="grid" style="grid-template-columns:minmax(0,1.2fr) minmax(270px,.8fr)">
    <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Thông tin câu lạc bộ</h3><div class="panel-subtitle">Thông tin do người chơi thiết lập cho sự nghiệp này</div></div><span class="tag tag-green">Đang quản lý</span></div>
      <form id="club-form"><div class="form-grid">
        <div class="form-group"><label for="club-name">Tên câu lạc bộ</label><input id="club-name" maxlength="45" value="${esc(state.club.name)}" required></div>
        <div class="form-group"><label for="club-country">Quốc gia</label><input id="club-country" value="${esc(state.club.country)}" required></div>
        <div class="form-group"><label for="club-league">Giải đấu tham gia</label><input id="club-league" value="${esc(state.club.league)}"></div>
        <div class="form-group"><label for="club-stadium">Tên sân vận động</label><input id="club-stadium" value="${esc(state.club.stadium)}"></div>
        <div class="form-group"><label>Ngân sách ban đầu của sự nghiệp</label><input value="${compactMoney(state.club.budget)}" disabled><small class="form-hint">Đây là ngân sách mô phỏng, không phải số liệu tài chính ngoài đời.</small></div>
        <div class="form-group"><label>Sức chứa hiện tại</label><input value="${state.stadium.capacity.toLocaleString('vi-VN')} chỗ" disabled></div>
      </div><div class="form-actions"><button class="button button-primary" type="submit">Lưu thông tin câu lạc bộ</button></div></form>
    </div>
    <div class="panel"><div class="panel-header"><h3 class="panel-title">Tổng quan quản trị</h3><span class="tag tag-gray">Mô phỏng</span></div>
      <div class="stat-tile" style="margin-bottom:9px"><small>NGÂN SÁCH CHUYỂN NHƯỢNG</small><div class="budget-big">${compactMoney(state.club.budget)}</div></div>
      <div class="data-line"><span>Quỹ lương mùa giải</span><strong>${compactMoney(state.club.wage)}</strong></div>
      <div class="data-line"><span>Đẳng cấp sân vận động</span><strong>Cấp ${state.stadium.level}</strong></div>
      <div class="data-line"><span>Số cầu thủ đã đăng ký</span><strong>${state.squad.length}</strong></div>
      <div class="data-line"><span>Sơ đồ đang dùng</span><strong>${state.club.formation}</strong></div>
      <div class="notice" style="margin-top:13px">Đây là dữ liệu sự nghiệp do trò chơi quản lý. Chưa có kết nối với báo cáo tài chính của một câu lạc bộ có thật.</div>
    </div>
  </div>
  <div class="section-grid grid" style="margin-top:1px">
    ${featureCard('♟','Đội hình và nhân sự','Đăng ký cầu thủ, sắp xếp đội chính và đội dự bị.','tactics','Mở đội hình')}
    ${featureCard('⇄','Chuyển nhượng','Tìm kiếm cầu thủ và thực hiện giao dịch mô phỏng.','transfers','Mở thị trường')}
    ${featureCard('▥','Cơ sở vật chất','Quản lý sân vận động, trung tâm y tế và trung tâm huấn luyện.','stadium','Nâng cấp cơ sở vật chất')}
  </div>`;
}
function featureCard(icon,title,description,route,button){return `<div class="feature-card"><div class="feature-icon">${icon}</div><strong>${title}</strong><p>${description}</p><button class="button button-quiet button-small" data-route="${route}">${button} ↗</button></div>`;}
function nationalPage(){
  const chosen=state.national.squad.map(id=>players.find(p=>p.id===id)).filter(Boolean);
  return `<div class="grid" style="grid-template-columns:minmax(0,1.15fr) minmax(260px,.85fr)">
    <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Thiết lập đội tuyển</h3><div class="panel-subtitle">Chọn đội tuyển và lưu danh sách triệu tập mô phỏng</div></div></div>
      <form id="national-form"><div class="form-grid"><div class="form-group"><label for="national-team">Đội tuyển quốc gia</label><select id="national-team">${['Việt Nam','Argentina','Brazil','Pháp','Đức','Tây Ban Nha','Anh','Bồ Đào Nha','Hà Lan','Ý'].map(n=>`<option ${state.national.team===n?'selected':''}>${n}</option>`).join('')}</select></div><div class="form-group"><label for="national-formation">Sơ đồ đội hình</label><select id="national-formation">${Object.keys(formations).map(f=>`<option ${state.national.formation===f?'selected':''}>${f}</option>`).join('')}</select></div></div><div class="form-actions"><button class="button button-primary">Lưu đội tuyển</button></div></form>
      <div class="notice notice-blue" style="margin-top:12px">Đây là khu vực quản lý đội tuyển trong sự nghiệp mô phỏng. Danh sách triệu tập chính thức và lịch quốc tế chỉ hiển thị khi đã đồng bộ nguồn dữ liệu có thể kiểm chứng.</div>
    </div>
    <div class="panel"><div class="panel-header"><h3 class="panel-title">Danh sách triệu tập</h3><span class="tag tag-gray">${chosen.length} cầu thủ</span></div>${chosen.length?chosen.map(p=>`<div class="event-item"><div class="player-avatar">${initials(p.name)}</div><div class="event-copy"><strong>${esc(p.name)}</strong><small>${esc(p.position)} · ${esc(p.nationality)}</small></div><button class="text-link" data-action="national-remove" data-id="${p.id}">Bỏ</button></div>`).join(''):emptyState('⚑','Chưa có cầu thủ','Chọn cầu thủ trong danh sách bên dưới để thêm vào đội tuyển mô phỏng.')}</div>
  </div>
  <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Cầu thủ có thể triệu tập</h3><div class="panel-subtitle">Danh sách sơ bộ, chưa xác minh câu lạc bộ hiện tại</div></div></div><div class="toolbar"><div class="searchbox"><input id="national-search" placeholder="Tìm cầu thủ hoặc quốc tịch..."></div></div><div class="profile-grid" id="national-candidates">${players.slice(0,9).map(p=>profileCard(p,true,'national-add')).join('')}</div></div>`;
}
function profileCard(p,withAction=false,action='add-player'){
  const included=action==='national-add'?state.national.squad.includes(p.id):action==='add-legend-player'?state.legacyClub.squad.includes(p.id):state.squad.includes(p.id);
  return `<div class="profile-card"><div class="player-avatar">${initials(p.name)}</div><div class="profile-info"><strong>${esc(p.name)}</strong><small>${esc(p.nationality)} · ${esc(p.position)}</small><span class="tag ${p.era==='Huyền thoại'?'tag-amber':'tag-blue'}">${esc(p.era)}</span></div>${withAction?`<button class="button button-small ${included?'button-quiet':'button-primary'}" data-action="${included?(action==='national-add'?'national-remove':action==='add-legend-player'?'remove-legend-player':'remove-player'):action}" data-id="${p.id}" ${included&&action==='national-add'?'title="Bỏ khỏi danh sách triệu tập"':''}>${included?'Đã chọn':'Thêm'}</button>`:''}</div>`;
}
function playersPage(){
  let list=players.filter(p=>playerFilter==='Tất cả'||p.era===playerFilter);
  if(playerSearch)list=list.filter(p=>`${p.name} ${p.nationality} ${p.position}`.toLocaleLowerCase('vi').includes(playerSearch.toLocaleLowerCase('vi')));
  return `<div class="notice notice-blue" style="margin-bottom:13px"><strong>Trạng thái dữ liệu:</strong> Danh sách hiện tại chỉ xác nhận các tên cầu thủ có thật từ đặc tả và danh sách sơ bộ. Ảnh, ngày sinh, câu lạc bộ hiện tại, thống kê, giá trị chuyển nhượng và hồ sơ chi tiết chưa được đồng bộ; không hiển thị số liệu tự bịa.</div>
    <div class="toolbar"><div class="toolbar-left"><div class="searchbox"><input id="player-search" value="${esc(playerSearch)}" placeholder="Tìm theo tên, quốc tịch, vị trí..."></div><select id="player-filter" class="filter-select">${['Tất cả','Đương đại','Huyền thoại'].map(v=>`<option ${playerFilter===v?'selected':''}>${v}</option>`).join('')}</select></div><div class="toolbar-right"><span class="tag tag-gray">${list.length} hồ sơ sơ bộ</span></div></div>
    <div class="profile-grid">${list.map(p=>profileCard(p,true)).join('')||emptyState('⌕','Không tìm thấy cầu thủ','Thử đổi từ khóa hoặc bộ lọc.')}</div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><h3 class="panel-title">Danh sách định danh</h3><button class="text-link" data-route="settings">Kết nối nguồn dữ liệu ↗</button></div><div class="table-wrap"><table><thead><tr><th>CẦU THỦ</th><th>VỊ TRÍ THAM KHẢO</th><th>THỜI KỲ</th><th>TRẠNG THÁI HỒ SƠ</th><th></th></tr></thead><tbody>${list.map(p=>playerRow(p,true)).join('')}</tbody></table></div></div>`;
}
function transferPage(){
  let list=players.filter(p=>transferFilter==='Tất cả'||p.era===transferFilter);
  if(transferSearch)list=list.filter(p=>`${p.name} ${p.nationality} ${p.position}`.toLocaleLowerCase('vi').includes(transferSearch.toLocaleLowerCase('vi')));
  return `<div class="grid" style="grid-template-columns:minmax(0,1.4fr) minmax(250px,.6fr);margin-bottom:14px">
    <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Ngân sách chuyển nhượng mô phỏng</h3><div class="panel-subtitle">Số dư do sự nghiệp của bạn quản lý, không phải giá trị thị trường thật</div></div><span class="tag tag-amber">MÔ PHỎNG</span></div><div class="budget-big">${compactMoney(state.club.budget)}</div><div class="progress" style="height:7px;margin:10px 0"><span style="width:${Math.min(100,state.club.budget/500000000000*100)}%"></span></div><div class="data-line"><span>Quỹ lương mùa giải</span><strong>${compactMoney(state.club.wage)}</strong></div><div class="data-line"><span>Đã chi trong sự nghiệp</span><strong>${compactMoney(state.finance.transferSpend)}</strong></div></div>
    <div class="panel"><div class="panel-header"><h3 class="panel-title">Quy tắc giao dịch</h3></div><p style="font-size:8px;color:#7f8d84;line-height:1.7;margin:0 0 11px">Giá đề nghị trong bản nền tảng là phí mô phỏng do trò chơi tính. Không được hiểu là giá trị thị trường hoặc mức phí thật của cầu thủ.</p><div class="notice">Các điều khoản lương, thời hạn hợp đồng và phí thực tế cần dữ liệu được cấp phép hoặc người chơi nhập.</div></div>
    </div>
    <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Tìm kiếm cầu thủ</h3><div class="panel-subtitle">Mục tiêu chuyển nhượng từ danh sách định danh sơ bộ</div></div></div><div class="toolbar"><div class="toolbar-left"><div class="searchbox"><input id="transfer-search" value="${esc(transferSearch)}" placeholder="Nhập tên cầu thủ..."></div><select id="transfer-filter" class="filter-select">${['Tất cả','Đương đại','Huyền thoại'].map(v=>`<option ${transferFilter===v?'selected':''}>${v}</option>`).join('')}</select></div><span class="tag tag-gray">${list.length} mục tiêu</span></div>
    <div class="table-wrap"><table><thead><tr><th>CẦU THỦ</th><th>VỊ TRÍ</th><th>THỜI KỲ</th><th>GIÁ THỊ TRƯỜNG THẬT</th><th>THAO TÁC</th></tr></thead><tbody>${list.map(p=>`<tr><td><div class="player-cell"><div class="player-avatar">${initials(p.name)}</div><div><strong>${esc(p.name)}</strong><small>${esc(p.nationality)}</small></div></div></td><td>${esc(p.position)}</td><td>${esc(p.era)}</td><td><span class="tag tag-gray">Chưa có dữ liệu</span></td><td><button class="button button-primary button-small" data-action="offer-player" data-id="${p.id}">Gửi đề nghị mô phỏng</button></td></tr>`).join('')}</tbody></table></div></div>`;
}
function tacticsPage(){
  const formation=state.club.formation;
  const coords=formations[formation]||formations['4-3-3'];
  const roster=state.squad.map(id=>players.find(p=>p.id===id)).filter(Boolean);
  return `<div class="formation-layout"><div class="panel"><div class="panel-header"><div><h3 class="panel-title">Sơ đồ chiến thuật ${formation}</h3><div class="panel-subtitle">Bản bố trí sân 2D; các vị trí có thể điều chỉnh ở bước tiếp theo</div></div><span class="tag tag-green">Sơ đồ đang dùng</span></div>
    <div class="pitch"><div class="pitch-midline"></div><div class="pitch-circle"></div><div class="pitch-box top"></div><div class="pitch-box bottom"></div><span class="pitch-label" style="top:18px;left:50%;transform:translateX(-50%)">KHUNG THÀNH ĐỐI PHƯƠNG</span><span class="pitch-label" style="bottom:17px;left:50%;transform:translateX(-50%)">KHUNG THÀNH ĐỘI NHÀ</span>${coords.map((pos,i)=>{const person=roster[i];return `<button class="shirt-token" title="${positionNames[pos[0]]||pos[0]} · ${person?esc(person.name):'Chưa gán cầu thủ'}" style="left:${pos[1]}%;top:${pos[2]}%" data-action="assign-slot" data-slot="${i}"><span>${i+1}</span><small>${person?esc(person.name.split(' ').slice(-1)[0]):(positionShort[pos[0]]||pos[0])}</small></button>`}).join('')}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><span class="form-hint">Sơ đồ hiển thị vị trí chiến thuật, không phải mô hình chuyển động 3D.</span><button class="button button-quiet button-small" data-route="players">Thêm cầu thủ vào đội</button></div></div>
    <div><div class="panel"><div class="panel-header"><h3 class="panel-title">Thiết lập chiến thuật</h3></div><div class="form-group"><label for="formation-select">Sơ đồ đội hình</label><select id="formation-select">${Object.keys(formations).map(f=>`<option ${f===formation?'selected':''}>${f}</option>`).join('')}</select></div><div class="form-group" style="margin-top:12px"><label for="style-select">Lối chơi tấn công</label><select id="style-select">${['Kiểm soát bóng','Phản công nhanh','Chuyền bóng trực diện','Tấn công biên','Phối hợp ngắn','Cân bằng'].map(s=>`<option ${state.club.style===s?'selected':''}>${s}</option>`).join('')}</select></div><div class="form-group" style="margin-top:12px"><label for="press-select">Cường độ gây áp lực</label><select id="press-select"><option>Thấp</option><option selected>Trung bình</option><option>Cao</option><option>Rất cao</option></select></div><div class="form-group" style="margin-top:12px"><label for="line-select">Độ cao hàng phòng ngự</label><select id="line-select"><option>Thấp</option><option selected>Tiêu chuẩn</option><option>Cao</option></select></div><div class="form-actions"><button class="button button-primary" data-action="save-tactics">Lưu chiến thuật</button></div></div>
    <div class="panel"><div class="panel-header"><h3 class="panel-title">Quy tắc bố trí</h3></div><div class="data-line"><span>Số vị trí trên sân</span><strong>11</strong></div><div class="data-line"><span>Cầu thủ đã đăng ký</span><strong>${roster.length}</strong></div><div class="data-line"><span>Vai trò chuyên môn</span><strong>${tacticalRoles.length} vai trò</strong></div><div class="notice" style="margin-top:11px">Các vai trò được Việt hóa trong giao diện. Chỉ số phù hợp vị trí sẽ được tính khi có bộ dữ liệu cầu thủ được xác minh.</div></div></div></div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><h3 class="panel-title">Cầu thủ đã đăng ký</h3><span class="tag tag-gray">${roster.length} cầu thủ</span></div>${roster.length?`<div class="table-wrap"><table><thead><tr><th>CẦU THỦ</th><th>VỊ TRÍ THAM KHẢO</th><th>VAI TRÒ THI ĐẤU</th><th>THAO TÁC</th></tr></thead><tbody>${roster.map(p=>`<tr><td><div class="player-cell"><div class="player-avatar">${initials(p.name)}</div><div><strong>${esc(p.name)}</strong><small>${esc(p.nationality)}</small></div></div></td><td>${esc(p.position)}</td><td><select data-player-role="${p.id}">${tacticalRoles.map(role=>`<option ${state.playerRoles?.[p.id]===role?'selected':''}>${role}</option>`).join('')}</select></td><td><button class="button button-quiet button-small" data-action="sell-player" data-id="${p.id}">Bán mô phỏng</button></td></tr>`).join('')}</tbody></table></div>`:emptyState('♟','Đội hình còn trống','Thêm cầu thủ trước khi thiết lập đội hình thi đấu.')}</div>`;
}
function matchPage(){
  const m=state.match;const team=activeTeamData();
  return `<div class="grid" style="grid-template-columns:minmax(0,1.35fr) minmax(260px,.65fr)">
    <div><div class="panel"><div class="panel-header"><div><h3 class="panel-title">Sân đấu mô phỏng 2D</h3><div class="panel-subtitle">Cầu thủ được bố trí trên sân, sự kiện được tạo bởi bộ máy mô phỏng của trò chơi</div></div><span class="tag tag-amber">KHÔNG PHẢI TRỰC TIẾP</span></div>
      <div class="match-banner" style="margin-bottom:13px"><div class="match-banner-top"><span>${esc(team.name)} · ĐỐI THỦ THAM CHIẾU</span><span>${m.finished?'Đã kết thúc':m.started?'Đang mô phỏng':'Chưa bắt đầu'}</span></div><div class="match-banner-content"><div class="team-block"><div class="team-badge">${initials(team.name)}</div><div><strong>${esc(team.name)}</strong><small>Đội nhà</small></div></div><div class="match-score">${m.started?`${m.home} : ${m.away}`:'— : —'}</div><div class="team-block"><div class="team-badge">${initials(selectedOpponent)}</div><div><strong>${esc(selectedOpponent)}</strong><small>Đội khách</small></div></div></div><div class="match-banner-bottom"><small>Phút ${m.minute} · ${state.career.season}</small><small>${team.formation}</small></div></div>
      <div class="pitch" style="height:360px"><div class="pitch-midline"></div><div class="pitch-circle"></div><div class="pitch-box top"></div><div class="pitch-box bottom"></div><span class="pitch-label" style="top:18px;left:50%;transform:translateX(-50%)">ĐỘI KHÁCH</span><span class="pitch-label" style="bottom:17px;left:50%;transform:translateX(-50%)">${esc(team.name.toUpperCase())}</span>${(formations[team.formation]||formations['4-3-3']).map((pos,i)=>`<div class="shirt-token" style="left:${pos[1]}%;top:${100-pos[2]}%"><span>${i+1}</span><small>${positionNames[pos[0]]||pos[0]}</small></div>`).join('')}<div class="event-dot" style="position:absolute;left:${m.started?`${30+(m.minute%40)}%`:'50%'};top:${m.started?`${35+(m.minute%25)}%`:'50%'};background:#fff;color:#d5a23e;border-radius:50%;box-shadow:0 1px 8px #003d23;font-size:13px">●</div></div>
      <div class="match-actions" style="margin-top:13px"><button class="button button-primary" data-action="simulate-match" ${m.finished?'disabled':''}>${m.started?'Mô phỏng tiếp diễn biến':'Bắt đầu mô phỏng trận đấu'}</button><button class="button button-quiet" data-action="reset-match">Trận đấu mới</button><button class="button button-quiet" data-route="tactics">Điều chỉnh chiến thuật</button><button class="button button-quiet" data-action="switch-team">${state.activeTeam==='legacy'?'Thi đấu bằng câu lạc bộ chính':'Thi đấu bằng CLB toàn huyền thoại'}</button></div>
      <div class="notice notice-blue" style="margin-top:11px">Mô hình sân 2D hiện tại là bản nền tảng tương tác. Hoạt ảnh người chơi 3D, điều khiển thời gian thực và chuyển động vật lý nâng cao chưa được triển khai.</div>
    </div>
    <div><div class="panel"><div class="panel-header"><h3 class="panel-title">Thống kê trận đấu</h3><span class="tag tag-gray">Mô phỏng</span></div><div class="metric-bars"><div class="metric-row"><span>Kiểm soát bóng</span><div class="metric-track"><span style="width:${m.possession}%"></span></div><strong>${m.possession}%</strong></div><div class="metric-row"><span>Sút bóng</span><div class="metric-track"><span style="width:${Math.min(100,m.shots*8)}%"></span></div><strong>${m.shots}</strong></div><div class="metric-row"><span>Sút trúng đích</span><div class="metric-track"><span style="width:${Math.min(100,m.onTarget*12)}%"></span></div><strong>${m.onTarget}</strong></div><div class="metric-row"><span>Đội khách ghi bàn</span><div class="metric-track"><span style="width:${Math.min(100,m.away*15)}%"></span></div><strong>${m.away}</strong></div></div></div>
      <div class="panel"><div class="panel-header"><h3 class="panel-title">Diễn biến trận đấu</h3><span class="tag tag-gray">${m.events.length} sự kiện</span></div><div class="timeline-wrap"><div class="timeline">${m.events.length?m.events.slice().reverse().map(e=>`<div class="timeline-row"><div class="timeline-minute">${e.minute}'</div><div class="timeline-marker">${e.icon}</div><div class="timeline-copy"><strong>${esc(e.title)}</strong><small>${esc(e.detail)}</small></div></div>`).join(''):emptyState('◷','Chưa có diễn biến','Bắt đầu mô phỏng để tạo các sự kiện trong trận.')}</div></div></div>
      <div class="panel"><div class="panel-header"><h3 class="panel-title">Đối thủ tham chiếu</h3></div><div class="form-group"><label for="opponent-select">Chọn câu lạc bộ đối đầu</label><select id="opponent-select">${['Real Madrid','Barcelona','Manchester City','Liverpool','Bayern Munich','Paris Saint-Germain','Arsenal','Manchester United'].map(n=>`<option ${selectedOpponent===n?'selected':''}>${n}</option>`).join('')}</select></div><small class="form-hint">Tên câu lạc bộ là tên riêng. Đội hình hiện tại chưa được đồng bộ từ nguồn dữ liệu.</small></div></div>
  </div>`;
}
function fixturesPage(){
  const opponents=['Real Madrid','Barcelona','Manchester City','Liverpool','Bayern Munich','Paris Saint-Germain'];
  const results=state.results;
  const upcoming=opponents.map((name,i)=>({name,date:dateVi(new Date(new Date(`${state.career.date}T12:00:00`).getTime()+((i+1)*7*86400000)).toISOString().slice(0,10)),round:i+1}));
  const tableTeams=[state.club.name,'Real Madrid','Barcelona','Manchester City','Liverpool','Bayern Munich'];
  const sorted=[{name:state.club.name,played:results.length,w:results.filter(r=>r.home>r.away).length,d:results.filter(r=>r.home===r.away).length,l:results.filter(r=>r.home<r.away).length,pts:results.reduce((s,r)=>s+(r.home>r.away?3:r.home===r.away?1:0),0)}];
  tableTeams.slice(1).forEach((name,i)=>sorted.push({name,played:0,w:0,d:0,l:0,pts:0}));
  sorted.sort((a,b)=>b.pts-a.pts||b.w-a.w);
  return `<div class="grid" style="grid-template-columns:minmax(0,1.15fr) minmax(270px,.85fr)"><div class="panel"><div class="panel-header"><div><h3 class="panel-title">Lịch thi đấu sắp tới</h3><div class="panel-subtitle">Các cặp đấu trong lịch mô phỏng</div></div><span class="tag tag-amber">LỊCH MẪU MÔ PHỎNG</span></div>${upcoming.map((m,i)=>`<div class="event-item"><div class="event-dot">⚽</div><div class="event-copy"><strong>${esc(state.club.name)} – ${esc(m.name)}</strong><small>Vòng ${m.round} · Đối thủ tham chiếu, chưa có lịch ngoài đời</small></div><span class="event-time">${m.date}</span></div>`).join('')}</div>
    <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Kết quả trong sự nghiệp</h3><div class="panel-subtitle">Chỉ tính các trận đã mô phỏng</div></div></div>${results.length?results.slice(0,6).map(r=>`<div class="event-item"><div class="event-dot">✓</div><div class="event-copy"><strong>${esc(r.homeName||state.club.name)} ${r.home} – ${r.away} ${esc(r.opponent)}</strong><small>${r.date} · Kết quả trong trò chơi</small></div><span class="tag tag-green">Đã đấu</span></div>`).join(''):emptyState('▤','Chưa có kết quả','Kết quả sẽ xuất hiện sau khi bạn mô phỏng trận đấu.')}</div></div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><div><h3 class="panel-title">Bảng xếp hạng sự nghiệp</h3><div class="panel-subtitle">Bảng điểm giả lập, không phải bảng xếp hạng chính thức của giải đấu</div></div><span class="tag tag-amber">MÔ PHỎNG</span></div><div class="table-wrap"><table><thead><tr><th>HẠNG</th><th>CÂU LẠC BỘ</th><th>TRẬN</th><th>THẮNG</th><th>HÒA</th><th>THUA</th><th>ĐIỂM</th></tr></thead><tbody>${sorted.map((r,i)=>`<tr><td><span class="badge-rank">${String(i+1).padStart(2,'0')}</span></td><td><strong>${esc(r.name)}</strong></td><td>${r.played}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td><strong>${r.pts}</strong></td></tr>`).join('')}</tbody></table></div></div>
    <div class="notice notice-blue">Danh sách giải đấu, lịch chính thức, bảng xếp hạng ngoài đời và các giải cấp thấp hơn sẽ cần nguồn dữ liệu/API có độ bao phủ phù hợp. Trang này không tuyên bố có đủ mọi giải đấu.</div>`;
}
function cloudAccountPanel(){
  if(!cloudConfig.supabase?.configured){
    return `<div class="panel cloud-panel"><div class="panel-header"><div><h3 class="panel-title">Tài khoản và lưu trữ đám mây</h3><div class="panel-subtitle">Lưu sự nghiệp riêng trên tài khoản của bạn</div></div><span class="tag tag-amber">Chưa cấu hình</span></div><div class="notice notice-blue">Chủ dự án cần tạo dự án Supabase, chạy tệp database/supabase-auth-saves.sql và thêm SUPABASE_URL cùng SUPABASE_PUBLISHABLE_KEY vào biến môi trường máy chủ. Chưa có khóa nên chức năng tài khoản chưa thể hoạt động.</div></div>`;
  }
  if(!cloudClient){
    return `<div class="panel cloud-panel"><div class="panel-header"><h3 class="panel-title">Tài khoản và lưu trữ đám mây</h3><span class="tag tag-amber">Đang kết nối</span></div><p class="form-hint">Đang khởi tạo dịch vụ tài khoản. Hãy tải lại trang nếu trạng thái không thay đổi.</p></div>`;
  }
  if(!cloudUser){
    return `<div class="panel cloud-panel"><div class="panel-header"><div><h3 class="panel-title">Tài khoản người chơi</h3><div class="panel-subtitle">Đăng nhập để lưu sự nghiệp trên nhiều thiết bị</div></div><span class="tag tag-gray">Chưa đăng nhập</span></div><div class="form-grid"><div class="form-group"><label for="cloud-display-name">Tên hiển thị (khi tạo tài khoản)</label><input id="cloud-display-name" maxlength="40" placeholder="Tên người chơi"></div><div class="form-group"><label for="cloud-email">Địa chỉ thư điện tử</label><input id="cloud-email" type="email" autocomplete="email" placeholder="ban@example.com"></div><div class="form-group"><label for="cloud-password">Mật khẩu</label><input id="cloud-password" type="password" autocomplete="current-password" minlength="8" placeholder="Ít nhất 8 ký tự"></div></div><div class="form-actions" style="justify-content:flex-start"><button class="button button-primary" data-action="cloud-signin">Đăng nhập</button><button class="button button-quiet" data-action="cloud-signup">Tạo tài khoản</button></div><div class="notice notice-blue" style="margin-top:12px">Dùng địa chỉ thư điện tử của bạn và mật khẩu riêng. Không chia sẻ mật khẩu hoặc mã xác nhận với người khác. Nếu cần xác nhận thư điện tử, hãy mở thư Supabase gửi đến bạn.</div></div>`;
  }
  const slots = cloudSaves.length ? cloudSaves.map(save=>`<div class="cloud-save-row"><div class="cloud-save-copy"><strong>${esc(save.save_name)}</strong><small>${esc(new Date(save.updated_at).toLocaleString('vi-VN'))} · ${esc(save.id===state.cloudSaveId?'Bản đang mở':'Bản lưu riêng')}</small></div><div class="cloud-row-actions"><button class="button button-quiet button-small" data-action="cloud-load" data-id="${esc(save.id)}">Tải</button><button class="button button-quiet button-small" data-action="cloud-delete" data-id="${esc(save.id)}">Xóa</button></div></div>`).join('') : emptyState('☁','Chưa có sự nghiệp trên đám mây','Tạo bản lưu đầu tiên để có thể tiếp tục trên thiết bị khác.');
  const backups = cloudBackups.length ? cloudBackups.map(item=>`<div class="cloud-save-row"><div class="cloud-save-copy"><strong>Bản sao dự phòng</strong><small>${esc(item.createdAt ? new Date(item.createdAt).toLocaleString('vi-VN') : 'Thời điểm không rõ')} · ${(item.size/1024).toFixed(1)} KB</small></div><button class="button button-quiet button-small" data-action="cloud-restore-backup" data-key="${esc(item.key)}">Khôi phục</button></div>`).join('') : `<p class="form-hint">Chưa có bản sao trong kho dự phòng, hoặc dịch vụ sao lưu chưa được cấu hình.</p>`;
  return `<div class="panel cloud-panel"><div class="panel-header"><div><h3 class="panel-title">Tài khoản người chơi</h3><div class="panel-subtitle">${esc(cloudUser.email || 'Tài khoản đã đăng nhập')}</div></div><span class="tag tag-green">Đã đăng nhập</span></div><div class="data-line"><span>Tài khoản</span><strong>${esc(cloudUser.email || 'Đã xác thực')}</strong></div><div class="data-line"><span>Lưu trữ chính</span><strong>Supabase</strong></div><div class="data-line"><span>Sao lưu độc lập</span><strong>${cloudConfig.backup?.configured?'Đã cấu hình':'Chưa cấu hình'}</strong></div><div class="form-grid" style="margin-top:12px"><div class="form-group"><label for="cloud-save-name">Tên bản sự nghiệp</label><input id="cloud-save-name" maxlength="80" value="${esc(state.cloudSaveName || 'Sự nghiệp mới')}"></div></div><div class="form-actions" style="justify-content:flex-start;flex-wrap:wrap"><button class="button button-primary" data-action="cloud-save">Lưu / cập nhật bản đang mở</button><button class="button button-quiet" data-action="cloud-save-new">Tạo ô lưu mới</button><button class="button button-quiet" data-action="cloud-refresh">Làm mới danh sách</button><button class="button button-quiet" data-action="cloud-backup" ${cloudConfig.backup?.configured?'':'disabled'}>Sao lưu ngay</button><button class="button button-quiet" data-action="cloud-signout">Đăng xuất</button></div><div class="notice notice-green" style="margin-top:12px">Tự động lưu đám mây sẽ cập nhật bản đang mở sau các thay đổi trong trò chơi. Bản trên thiết bị vẫn được giữ làm lớp dự phòng.</div><div class="cloud-section"><div class="panel-header"><h3 class="panel-title">Các ô sự nghiệp (${cloudSaves.length}/10)</h3></div>${slots}</div><div class="cloud-section"><div class="panel-header"><h3 class="panel-title">Các bản sao dự phòng</h3><span class="tag ${cloudConfig.backup?.configured?'tag-green':'tag-amber'}">${cloudConfig.backup?.configured?'Kho độc lập':'Chưa sẵn sàng'}</span></div>${backups}</div></div>`;
}

function careerPage(){
  return `${cloudAccountPanel()}<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(280px,.8fr)"><div class="panel"><div class="panel-header"><div><h3 class="panel-title">Điều khiển thời gian</h3><div class="panel-subtitle">Tiến trình sự nghiệp được lưu độc lập trong bản chơi này</div></div><span class="tag ${state.career.paused?'tag-amber':'tag-green'}">${state.career.paused?'Đang tạm dừng':'Đang hoạt động'}</span></div><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:9px"><div class="stat-tile"><small>MÙA GIẢI</small><strong>${state.career.season}</strong></div><div class="stat-tile"><small>NGÀY TRONG SỰ NGHIỆP</small><strong>${state.career.day}</strong></div><div class="stat-tile"><small>NGÀY MÔ PHỎNG</small><strong>${dateVi(state.career.date)}</strong></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:15px"><button class="button button-primary" data-action="advance-day">Tiến tới ngày tiếp theo →</button><button class="button button-quiet" data-action="advance-week">Tiến tới tuần tiếp theo</button><button class="button button-quiet" data-action="toggle-pause">${state.career.paused?'Tiếp tục thời gian':'Tạm dừng thời gian'}</button></div><div class="form-group" style="margin-top:16px"><label for="speed-select">Tốc độ mô phỏng thời gian</label><select id="speed-select"><option value="1" ${state.career.speed===1?'selected':''}>Bình thường</option><option value="2" ${state.career.speed===2?'selected':''}>Nhanh</option><option value="3" ${state.career.speed===3?'selected':''}>Rất nhanh</option></select></div><div class="notice" style="margin-top:14px">Phiên bản hiện tại cập nhật ngày và nhật ký sự kiện cơ bản. Lịch mùa giải tự động đầy đủ, AI chuyển nhượng, giải nghệ và hệ thống hợp đồng nhiều năm vẫn cần phát triển tiếp.</div></div>
    <div class="panel"><div class="panel-header"><h3 class="panel-title">Lưu cục bộ dự phòng</h3></div><div class="data-line"><span>Bộ nhớ trên thiết bị này</span><strong>Đang bật</strong></div><div class="data-line"><span>Tên bản đang mở</span><strong>${esc(state.cloudSaveName||'Chưa đặt tên')}</strong></div><button class="button button-quiet button-small" style="margin-top:13px" data-action="save-local">Lưu ngay trên thiết bị</button><div class="notice notice-blue" style="margin-top:12px">Bộ nhớ trình duyệt chỉ là bản dự phòng trên thiết bị hiện tại. Muốn tiếp tục trên thiết bị khác, hãy đăng nhập và lưu trong mục Tài khoản và lưu trữ đám mây ở phía trên.</div></div></div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><h3 class="panel-title">Nhật ký sự nghiệp</h3><span class="tag tag-gray">${state.events.length} mục</span></div><div class="event-list">${state.events.map(e=>`<div class="event-item"><div class="event-dot">${e.icon}</div><div class="event-copy"><strong>${esc(e.title)}</strong><small>${esc(e.detail)}</small></div><span class="event-time">${esc(e.date)}</span></div>`).join('')}</div></div>`;
}
function academyPage(){
  return `<div class="notice notice-blue" style="margin-bottom:14px"><strong>Nguyên tắc dữ liệu học viện:</strong> Không tự tạo tên cầu thủ trẻ. Danh sách đội trẻ, ngày sinh, ảnh, đội đang thi đấu và trạng thái tốt nghiệp phải lấy từ nguồn xác minh của từng câu lạc bộ.</div><div class="grid" style="grid-template-columns:1fr 1fr"><div class="panel"><div class="panel-header"><h3 class="panel-title">Cầu thủ trẻ có dữ liệu</h3><span class="tag tag-gray">${state.academy.length} hồ sơ</span></div>${state.academy.length?state.academy.map(p=>`<div class="event-item"><div class="player-avatar">${initials(p.name)}</div><div class="event-copy"><strong>${esc(p.name)}</strong><small>${esc(p.position)} · ${esc(p.status)}</small></div></div>`).join(''):emptyState('⌂','Chưa có dữ liệu học viện','Chưa kết nối nguồn dữ liệu có danh sách cầu thủ trẻ xác minh.')}</div><div class="panel"><div class="panel-header"><h3 class="panel-title">Trạng thái đào tạo</h3></div><div class="data-line"><span>Cầu thủ đang thuộc đội trẻ</span><strong>Chưa có dữ liệu</strong></div><div class="data-line"><span>Cầu thủ đã tốt nghiệp</span><strong>Chưa có dữ liệu</strong></div><div class="data-line"><span>Cầu thủ trẻ được chiêu mộ từ nơi khác</span><strong>Chưa có dữ liệu</strong></div><div class="data-line"><span>Khả năng đôn lên đội một</span><strong>Chưa đánh giá</strong></div><div class="notice" style="margin-top:13px">Các chỉ số tiềm năng và quá trình phát triển của trò chơi sẽ được phân biệt với dữ liệu thành tích ngoài đời.</div></div></div>`;
}
function scoutingPage(){
  return `<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(260px,.7fr)"><div class="panel"><div class="panel-header"><h3 class="panel-title">Giao nhiệm vụ tìm kiếm</h3><span class="tag tag-green">Mô phỏng quản trị</span></div><form id="scout-form"><div class="form-grid"><div class="form-group"><label for="scout-role">Vị trí nhân sự</label><select id="scout-role"><option>Giám đốc tuyển trạch</option><option>Tuyển trạch viên trong nước</option><option>Tuyển trạch viên quốc tế</option><option>Tuyển trạch viên trẻ</option><option>Chuyên viên phân tích đối thủ</option></select></div><div class="form-group"><label for="scout-country">Quốc gia tìm kiếm</label><input id="scout-country" value="Việt Nam" required></div><div class="form-group"><label for="scout-position">Vị trí cầu thủ</label><select id="scout-position">${Object.values(positionNames).filter((x,i,a)=>a.indexOf(x)===i).map(x=>`<option>${x}</option>`).join('')}</select></div><div class="form-group"><label for="scout-age">Nhóm tuổi</label><select id="scout-age"><option>Không giới hạn</option><option>Dưới 18 tuổi</option><option>18–21 tuổi</option><option>22–25 tuổi</option><option>26–30 tuổi</option><option>Trên 30 tuổi</option></select></div><div class="form-group"><label for="scout-budget">Ngân sách tối đa (mô phỏng)</label><input id="scout-budget" type="number" min="0" value="50000000000"></div><div class="form-group"><label for="scout-type">Loại cầu thủ</label><select id="scout-type"><option>Đội một</option><option>Cầu thủ trẻ</option><option>Huyền thoại</option><option>Đa năng</option></select></div></div><div class="form-actions"><button class="button button-primary">Tạo nhiệm vụ tuyển trạch</button></div></form></div><div class="panel"><div class="panel-header"><h3 class="panel-title">Nhân sự tuyển trạch</h3></div><div class="data-line"><span>Giám đốc tuyển trạch</span><strong>Chưa tuyển dụng</strong></div><div class="data-line"><span>Tuyển trạch viên trong nước</span><strong>Chưa tuyển dụng</strong></div><div class="data-line"><span>Tuyển trạch viên quốc tế</span><strong>Chưa tuyển dụng</strong></div><div class="data-line"><span>Chuyên viên phân tích</span><strong>Chưa tuyển dụng</strong></div><div class="notice" style="margin-top:13px">Nhân sự mẫu chưa có tên, kinh nghiệm, quốc tịch hay mức lương giả. Chỉ tạo hồ sơ khi có dữ liệu hoặc do người chơi tự nhập.</div></div></div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><h3 class="panel-title">Nhiệm vụ đang theo dõi</h3><span class="tag tag-gray">${state.scouting.length} nhiệm vụ</span></div>${state.scouting.length?state.scouting.map(s=>`<div class="event-item"><div class="event-dot">⌕</div><div class="event-copy"><strong>${esc(s.role)} · ${esc(s.country)}</strong><small>${esc(s.position)} · ${esc(s.age)} · Ngân sách ${compactMoney(s.budget)}</small></div><span class="tag tag-amber">Đang chờ dữ liệu</span></div>`).join(''):emptyState('⌕','Chưa có nhiệm vụ','Tạo nhiệm vụ để lưu tiêu chí tuyển trạch trong sự nghiệp.')}</div>`;
}
function stadiumPage(){
  const parts=[['roof','Mái che'],['pitch','Mặt cỏ'],['lights','Hệ thống chiếu sáng'],['vip','Khu VIP'],['medical','Trung tâm y tế'],['training','Trung tâm huấn luyện']];
  return `<div class="grid" style="grid-template-columns:minmax(0,1.05fr) minmax(270px,.95fr)"><div class="panel"><div class="panel-header"><div><h3 class="panel-title">${esc(state.club.stadium)}</h3><div class="panel-subtitle">Sân vận động của câu lạc bộ trong sự nghiệp</div></div><span class="tag tag-green">Cấp ${state.stadium.level}</span></div><div style="height:180px;border-radius:12px;background:linear-gradient(145deg,#19392c,#277b50);position:relative;overflow:hidden;display:grid;place-items:center;color:#fff"><div style="width:65%;height:68%;border:2px solid #d8f3df;border-radius:10px;position:relative;box-shadow:0 0 0 16px rgba(255,255,255,.045),0 0 0 32px rgba(255,255,255,.035)"><div style="position:absolute;left:50%;top:0;bottom:0;width:1px;background:#d8f3df"></div><div style="position:absolute;width:43px;height:43px;border:1px solid #d8f3df;border-radius:50%;top:50%;left:50%;transform:translate(-50%,-50%)"></div></div><div style="position:absolute;bottom:13px;font-size:8px;letter-spacing:1.2px;color:#cae9d3">PHỐI CẢNH SÂN VẬN ĐỘNG MÔ PHỎNG</div></div><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:8px;margin-top:13px"><div class="stat-tile"><small>SỨC CHỨA</small><strong>${state.stadium.capacity.toLocaleString('vi-VN')}</strong></div><div class="stat-tile"><small>CẤP ĐỘ</small><strong>${state.stadium.level}</strong></div><div class="stat-tile"><small>DOANH THU MÔ PHỎNG</small><strong>${compactMoney(state.finance.income)}</strong></div></div></div><div class="panel"><div class="panel-header"><h3 class="panel-title">Nâng cấp hạng mục</h3><span class="tag tag-amber">Chi phí mô phỏng</span></div>${parts.map(([key,label])=>`<div class="data-line"><span>${label} · Cấp ${state.stadium[key]}</span><button class="button button-quiet button-small" data-action="upgrade-stadium" data-part="${key}">Nâng cấp</button></div>`).join('')}<div class="notice" style="margin-top:12px">Nâng cấp sẽ trừ ngân sách sự nghiệp. Chi phí và hiệu quả là quy tắc trong trò chơi, không phản ánh dự toán xây dựng thật.</div></div></div>`;
}
function financePage(){
  return `<div class="stats-grid">${statCard('NGÂN SÁCH CÒN LẠI',compactMoney(state.club.budget),'Số dư mô phỏng','◈')}${statCard('QUỸ LƯƠNG',compactMoney(state.club.wage),'Ngân sách lương mùa giải','▤')}${statCard('TỔNG CHI CHUYỂN NHƯỢNG',compactMoney(state.finance.transferSpend),'Phát sinh trong bản lưu','⇄')}${statCard('THU NHẬP MÔ PHỎNG',compactMoney(state.finance.income),'Do trò chơi ghi nhận','↗')}</div><div class="grid" style="grid-template-columns:1fr 1fr"><div class="panel"><div class="panel-header"><h3 class="panel-title">Tổng quan thu chi</h3><span class="tag tag-amber">DỮ LIỆU MÔ PHỎNG</span></div><div class="bar-chart">${[['T7',22],['T8',34],['T9',47],['T10',38],['T11',57],['T12',48],['T1',67],['T2',55],['T3',75],['T4',61],['T5',80],['T6',69]].map(([m,v])=>`<div class="bar-col"><strong>${v}%</strong><span style="height:${v}%"></span><small>${m}</small></div>`).join('')}</div><div class="form-hint" style="margin-top:11px">Biểu đồ hiển thị chỉ số minh họa để kiểm tra bố cục; chưa dựa trên giao dịch tài chính thực.</div></div><div class="panel"><div class="panel-header"><h3 class="panel-title">Quản lý hợp đồng</h3></div><div class="data-line"><span>Số hợp đồng đã xác minh</span><strong>Chưa có dữ liệu</strong></div><div class="data-line"><span>Hợp đồng sắp hết hạn</span><strong>Chưa có dữ liệu</strong></div><div class="data-line"><span>Hợp đồng cho mượn</span><strong>Chưa có dữ liệu</strong></div><div class="data-line"><span>Gia hạn hợp đồng</span><strong>Chưa có dữ liệu</strong></div><div class="notice notice-blue" style="margin-top:12px">Chưa có dữ liệu hợp đồng thực tế. Có thể bổ sung biểu mẫu hợp đồng trò chơi sau khi xây dựng cơ sở dữ liệu cầu thủ và điều khoản.</div></div></div>`;
}
function awardsPage(){
  const awards=[['Ballon d’Or','Cầu thủ xuất sắc nhất năm'],['Chiếc giày vàng','Vua phá lưới mùa giải'],['Găng tay vàng','Thủ môn xuất sắc nhất'],['Cầu thủ trẻ xuất sắc nhất','Cầu thủ trẻ có thành tích nổi bật'],['Tiền vệ xuất sắc nhất','Giải thưởng vị trí'],['Hậu vệ xuất sắc nhất','Giải thưởng vị trí'],['Thủ môn xuất sắc nhất','Giải thưởng vị trí'],['Đội hình tiêu biểu mùa giải','Đội hình theo thành tích'],['Huấn luyện viên xuất sắc nhất năm','Giải thưởng huấn luyện']];
  return `<div class="legend-hero"><span class="tag">THÀNH TÍCH SỰ NGHIỆP</span><h2>Danh hiệu được tạo từ thành tích trong trò chơi</h2><p>Không nhầm lẫn giải thưởng ngoài đời với giải thưởng do mùa giải mô phỏng tính toán. Khi chưa có dữ liệu trận đấu đủ điều kiện, trạng thái sẽ để chờ.</p></div><div class="section-grid grid">${awards.map((a,i)=>`<div class="feature-card"><div class="feature-icon">${['♛','⚽','▣','✦','◇','⬡','◉','★','♜'][i]}</div><strong>${a[0]}</strong><p>${a[1]}</p><span class="tag tag-gray" style="margin-top:12px">${state.results.length?'Chờ hệ thống tổng kết':'Chưa có dữ liệu'}</span></div>`).join('')}</div>`;
}
function legendsPage(){
  const list=players.filter(p=>p.era==='Huyền thoại');
  return `<div class="legend-hero"><span class="tag">KHO LỊCH SỬ BÓNG ĐÁ NAM</span><h2>Những thế hệ xuất sắc qua mọi thời đại</h2><p>Chọn cầu thủ huyền thoại có thật, xem hồ sơ và thêm vào câu lạc bộ hiện đại trong mô phỏng. Các thông số đỉnh cao cần được nghiên cứu, kiểm chứng và cân bằng riêng; không trình bày như thành tích chính thức.</p><button class="button button-primary button-small" data-route="legendaryClub">Xây dựng CLB toàn huyền thoại ↗</button></div><div class="notice notice-blue" style="margin-bottom:13px">Kho hiện tại là danh sách khởi tạo giới hạn, không phải cơ sở dữ liệu toàn bộ lịch sử. Các huyền thoại nam cần được bổ sung theo từng quốc gia, vị trí, câu lạc bộ và thời kỳ từ nguồn có thể kiểm chứng.</div><div class="toolbar"><div class="toolbar-left"><div class="searchbox"><input id="legend-search" placeholder="Tìm huyền thoại theo tên hoặc quốc gia..."></div></div><span class="tag tag-amber">${list.length} định danh sơ bộ</span></div><div class="profile-grid" id="legend-list">${list.map(p=>profileCard(p,true,'add-legend-player')).join('')}</div>`;
}
function activeTeamData(){return state.activeTeam==='legacy'&&state.legacyClub.created?state.legacyClub:state.club;}
function legacyRosterCard(p){const prime=Boolean(state.legacyClub.primePlayers?.[p.id]);return `<div class="profile-card"><div class="player-avatar">${initials(p.name)}</div><div class="profile-info"><strong>${esc(p.name)}</strong><small>${esc(p.nationality)} · ${esc(p.position)}</small><span class="tag tag-amber">${prime?'Phiên bản đỉnh cao':'Hồ sơ huyền thoại'}</span></div><button class="button button-small ${prime?'button-primary':'button-quiet'}" data-action="toggle-prime" data-id="${p.id}">${prime?'Đã chọn đỉnh cao':'Chọn đỉnh cao'}</button><button class="text-link" data-action="sell-legend-player" data-id="${p.id}">Bán</button></div>`;}
function legendaryClubPage(){
  const lc=state.legacyClub;const roster=lc.squad.map(id=>players.find(p=>p.id===id)).filter(Boolean);
  return `<div class="legend-hero"><span class="tag">CHẾ ĐỘ ĐẶC BIỆT</span><h2>${lc.created?esc(lc.name):'Tự xây dựng câu lạc bộ trong mơ'}</h2><p>Thành lập câu lạc bộ hoàn toàn mới, chọn màu áo, sân vận động, ngân sách, giải đấu và tự chiêu mộ cầu thủ nam từ nhiều thời kỳ lịch sử. Mọi giao dịch và trận đấu trong chế độ này là mô phỏng.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag">${roster.length} cầu thủ huyền thoại</span><span class="tag">${compactMoney(lc.budget)} ngân sách</span><span class="tag">Mùa ${state.career.season}</span></div></div>
  <div class="grid" style="grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)"><div class="panel"><div class="panel-header"><div><h3 class="panel-title">Thành lập và tùy chỉnh câu lạc bộ</h3><div class="panel-subtitle">Thông tin riêng của chế độ huyền thoại</div></div><span class="tag tag-green">${lc.created?'Đã thành lập':'Chưa thành lập'}</span></div><form id="legend-club-form"><div class="form-grid"><div class="form-group"><label for="legend-name">Tên câu lạc bộ</label><input id="legend-name" maxlength="45" value="${esc(lc.name)}" required></div><div class="form-group"><label for="legend-country">Quốc gia</label><input id="legend-country" value="${esc(lc.country)}"></div><div class="form-group"><label for="legend-league">Giải đấu tham gia</label><input id="legend-league" value="${esc(lc.league)}"></div><div class="form-group"><label for="legend-stadium">Tên sân vận động</label><input id="legend-stadium" value="${esc(lc.stadium)}"></div><div class="form-group"><label for="legend-budget">Ngân sách ban đầu (mô phỏng)</label><input id="legend-budget" type="number" min="0" value="${lc.budget}"></div><div class="form-group"><label for="legend-color">Màu áo sân nhà</label><input id="legend-color" type="color" value="${lc.color}"></div><div class="form-group"><label for="legend-away-color">Màu áo sân khách</label><input id="legend-away-color" type="color" value="${lc.awayColor||'#f4f4f4'}"></div><div class="form-group"><label for="legend-emblem">Biểu tượng câu lạc bộ</label><select id="legend-emblem">${['✦','⚽','🛡','♛','🦅','★'].map(e=>`<option value="${e}" ${lc.emblem===e?'selected':''}>${e}</option>`).join('')}</select></div></div><div class="form-actions"><button class="button button-primary">${lc.created?'Lưu thay đổi':'Thành lập câu lạc bộ'}</button></div></form></div>
    <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Đội hình huyền thoại của bạn</h3><div class="panel-subtitle">Kết hợp những thời kỳ khác nhau</div></div><span class="tag tag-amber">${roster.length}/11+ vị trí</span></div>${roster.length?`<div class="profile-grid">${roster.map(p=>legacyRosterCard(p)).join('')}</div>`:emptyState('✦','Chưa chiêu mộ huyền thoại','Mở kho chuyển nhượng huyền thoại và thêm cầu thủ vào câu lạc bộ.')}
    <div class="form-actions" style="justify-content:flex-start"><button class="button button-quiet button-small" data-route="legends">Mở kho huyền thoại</button><button class="button button-primary button-small" data-action="copy-legacy-team">Dùng đội này ở trang trận đấu</button></div></div></div>
    <div class="grid" style="grid-template-columns:repeat(3,1fr);margin-top:1px"><div class="panel"><div class="panel-header"><h3 class="panel-title">Ngân sách</h3></div><div class="budget-big">${compactMoney(lc.budget)}</div><small class="form-hint">Ngân sách mô phỏng riêng</small></div><div class="panel"><div class="panel-header"><h3 class="panel-title">Đội hình kết hợp</h3></div><div class="budget-big">${roster.length}</div><small class="form-hint">Cầu thủ đã chiêu mộ</small></div><div class="panel"><div class="panel-header"><h3 class="panel-title">Đối đầu thế hệ hiện tại</h3></div><div class="budget-big">08</div><small class="form-hint">Câu lạc bộ tham chiếu có sẵn</small></div></div>
    <div class="notice notice-blue">Danh sách đội hình hiện tại chỉ là định danh sơ bộ. Phiên bản đỉnh cao, chỉ số theo thời kỳ, ảnh chân dung, số liệu lịch sử và giá chiêu mộ cần nguồn dữ liệu/thiết kế mô phỏng được xác minh trước khi công bố.</div>`;
}
function settingsPage(){
  return `${cloudAccountPanel()}<div class="grid" style="grid-template-columns:1fr 1fr"><div class="panel"><div class="panel-header"><div><h3 class="panel-title">Ngôn ngữ giao diện</h3><div class="panel-subtitle">Cấu hình bắt buộc của TransferHub</div></div><span class="tag tag-green">Tiếng Việt</span></div><div class="data-line"><span>Ngôn ngữ hiển thị</span><strong>Tiếng Việt (vi-VN)</strong></div><div class="data-line"><span>Ngày tháng</span><strong>DD/MM/YYYY</strong></div><div class="data-line"><span>Định dạng số</span><strong>Việt Nam</strong></div><div class="data-line"><span>Tiền tệ hiển thị</span><strong>Đồng Việt Nam (₫)</strong></div><div class="notice notice-green" style="margin-top:13px">Các nội dung điều hướng, nút, thông báo và mô tả trong bản nền tảng đã được viết bằng tiếng Việt. Tên riêng cầu thủ và câu lạc bộ được giữ nguyên.</div></div>
    <div class="panel"><div class="panel-header"><div><h3 class="panel-title">Nguồn dữ liệu bóng đá</h3><div class="panel-subtitle">Kết nối qua máy chủ để không lộ khóa truy cập</div></div><span class="tag ${providerStatus.configured?'tag-green':'tag-amber'}">${providerStatus.configured?'Đã cấu hình':'Chưa kết nối'}</span></div><div class="data-line"><span>Nhà cung cấp dự kiến</span><strong>API-Football / API-Sports</strong></div><div class="data-line"><span>Khóa truy cập</span><strong>Được quản lý riêng trên máy chủ</strong></div><div class="data-line"><span>Trạng thái</span><strong>${providerStatus.configured?'Có khóa trên máy chủ':'Chưa có khóa'}</strong></div><p class="form-hint" style="line-height:1.7">Không nhập khóa API vào trình duyệt. Hãy cấu hình biến môi trường trong trang quản lý dịch vụ máy chủ. Độ bao phủ giải đấu và quyền sử dụng còn tùy gói dịch vụ.</p><div class="notice" style="margin-top:12px">${esc(providerStatus.note)}</div><button class="button button-quiet button-small" style="margin-top:12px" data-action="refresh-provider">Kiểm tra kết nối</button></div>
    <div class="panel"><div class="panel-header"><h3 class="panel-title">Kiểm soát bản địa hóa</h3><span class="tag tag-green">Đang bật</span></div><div class="toggle-row"><div><strong style="font-size:8px">Giao diện tiếng Việt</strong><div class="form-hint">Không cho đổi giao diện sang ngôn ngữ khác</div></div><button class="toggle on" aria-label="Bật giao diện tiếng Việt" disabled></button></div><div class="toggle-row"><div><strong style="font-size:8px">Ánh xạ trạng thái dữ liệu</strong><div class="form-hint">Không đưa trực tiếp trạng thái tiếng Anh từ API ra màn hình</div></div><button class="toggle on" disabled></button></div><div class="toggle-row"><div><strong style="font-size:8px">Cảnh báo dữ liệu chưa xác minh</strong><div class="form-hint">Gắn nhãn trước khi hiển thị dữ liệu ngoài đời</div></div><button class="toggle on" disabled></button></div></div>
    <div class="panel"><div class="panel-header"><h3 class="panel-title">Bản lưu và quyền riêng tư</h3></div><div class="data-line"><span>Bản lưu thiết bị</span><strong>Trình duyệt hiện tại</strong></div><div class="data-line"><span>Bản lưu máy chủ</span><strong>${state.saveId?'Đã tạo':'Chưa tạo'}</strong></div><div class="data-line"><span>Tài khoản người chơi</span><strong>${cloudUser?'Đã đăng nhập':'Chưa đăng nhập'}</strong></div><button class="button button-primary button-small" style="margin-top:13px" data-action="save-local">Lưu tiến trình trên thiết bị</button><div class="notice notice-blue" style="margin-top:12px">Dùng khung tài khoản ở phía trên để đồng bộ sự nghiệp khi đã cấu hình Supabase.</div></div></div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><h3 class="panel-title">Phạm vi phát triển</h3><span class="tag tag-amber">Cần hoàn thiện theo giai đoạn</span></div><div class="data-line"><span>Nền tảng giao diện, điều hướng, tiếng Việt</span><strong>Đã có trong bản này</strong></div><div class="data-line"><span>Lưu sự nghiệp cục bộ và qua tài khoản</span><strong>Có bản cơ bản, chờ cấu hình dịch vụ</strong></div><div class="data-line"><span>Dữ liệu cầu thủ thực tế từ API</span><strong>Chưa đồng bộ nếu thiếu khóa</strong></div><div class="data-line"><span>Mô phỏng trận đấu 2D nâng cao và điều khiển thời gian thực</span><strong>Chưa hoàn thiện</strong></div><div class="data-line"><span>Đồ họa người chơi 3D</span><strong>Chưa triển khai</strong></div><div class="data-line"><span>AI chuyển nhượng, giải đấu tự động nhiều mùa</span><strong>Chưa hoàn thiện</strong></div><div class="data-line"><span>Kho huyền thoại toàn lịch sử có nguồn xác minh</span><strong>Chưa hoàn thiện</strong></div><div class="data-line"><span>Tài khoản và lưu sự nghiệp qua Supabase</span><strong>${cloudConfig.supabase?.configured?'Đã cấu hình, cần kiểm thử tài khoản':'Chờ cấu hình biến môi trường'}</strong></div><div class="data-line"><span>Sao lưu độc lập lên Cloudflare R2</span><strong>${cloudConfig.backup?.configured?'Đã cấu hình':'Chưa cấu hình'}</strong></div></div>`;
}
function renderPage(){
  updateShell();
  const renderers={overview:dashboard,club:clubPage,national:nationalPage,players:playersPage,transfers:transferPage,tactics:tacticsPage,matches:matchPage,fixtures:fixturesPage,career:careerPage,academy:academyPage,scouting:scoutingPage,stadium:stadiumPage,finance:financePage,awards:awardsPage,legends:legendsPage,legendaryClub:legendaryClubPage,settings:settingsPage};
  $('#page-content').innerHTML=(renderers[activeRoute]||dashboard)();
}
function refreshPlayers(){
  fetch('/api/players').then(r=>r.json()).then(payload=>{players=payload.data||[];renderPage();}).catch(()=>{players=[];renderPage();});
}
function addPlayer(id,target='squad'){
  const player=players.find(p=>p.id===id);if(!player)return;
  if(target==='national'){
    if(!state.national.squad.includes(id))state.national.squad.push(id);
    logEvent('Đã triệu tập cầu thủ',`${player.name} được thêm vào danh sách đội tuyển mô phỏng.`,'⚑');
  }else if(target==='legacy'){
    if(!state.legacyClub.created){notify('Hãy thành lập câu lạc bộ toàn huyền thoại trước khi chiêu mộ.','error');return;}
    if(!player.era.includes('Huyền thoại')){notify('Chỉ cầu thủ thuộc danh sách huyền thoại mới được thêm vào chế độ này.','error');return;}
    const fee=25000000000;if(state.legacyClub.budget<fee){notify('Ngân sách mô phỏng của câu lạc bộ huyền thoại không đủ.','error');return;}
    if(!state.legacyClub.squad.includes(id)){state.legacyClub.squad.push(id);state.legacyClub.budget-=fee;}
    logEvent('Đã chiêu mộ huyền thoại',`${player.name} được chiêu mộ với phí mô phỏng ${compactMoney(fee)}.`,'✦');
  }else{
    if(!state.squad.includes(id))state.squad.push(id);
    logEvent('Đã đăng ký cầu thủ',`${player.name} được thêm vào đội hình sự nghiệp.`,'♟');
  }
  saveLocal(false);notify('Đã cập nhật danh sách cầu thủ.');renderPage();
}
function removePlayer(id,target='squad'){
  const key=target==='national'?'national':target==='legacy'?'legacyClub':null;
  if(key){const prop='squad';state[key][prop]=state[key][prop].filter(x=>x!==id);if(key==='legacyClub'&&state.legacyClub.primePlayers)delete state.legacyClub.primePlayers[id];}
  else state.squad=state.squad.filter(x=>x!==id);
  saveLocal(false);renderPage();notify('Đã cập nhật đội hình.');
}
function showModal(title,body,actions=''){
  $('#modal').innerHTML=`<div class="modal-head"><div><h2 id="modal-title">${title}</h2></div><button class="modal-close" data-action="close-modal" aria-label="Đóng">×</button></div>${body}${actions}`;
  $('#modal-backdrop').hidden=false;
}
function closeModal(){$('#modal-backdrop').hidden=true;}
function offerPlayer(id){
  const p=players.find(x=>x.id===id);if(!p)return;
  const suggested=p.era==='Huyền thoại'?180000000000:90000000000;
  showModal('Đề nghị chiêu mộ mô phỏng',`<p>Bạn đang tạo đề nghị cho <strong>${esc(p.name)}</strong>. Mọi mức phí bên dưới là con số do trò chơi mô phỏng, không phải giá thị trường hoặc đề nghị có thật.</p><div class="form-group"><label for="offer-fee">Phí chuyển nhượng mô phỏng (₫)</label><input id="offer-fee" type="number" min="0" value="${suggested}"></div><div class="form-group" style="margin-top:11px"><label for="offer-wage">Tiền lương mùa giải mô phỏng (₫)</label><input id="offer-wage" type="number" min="0" value="12000000000"></div><div class="form-group" style="margin-top:11px"><label for="offer-term">Thời hạn hợp đồng</label><select id="offer-term"><option>1 mùa giải</option><option selected>2 mùa giải</option><option>3 mùa giải</option><option>4 mùa giải</option><option>5 mùa giải</option></select></div><div class="notice" style="margin-top:13px">Hồ sơ thực tế, hợp đồng và tình trạng cầu thủ chưa được đồng bộ. Thao tác chỉ thay đổi bản lưu sự nghiệp của bạn.</div><div class="form-actions"><button class="button button-quiet" data-action="close-modal">Hủy</button><button class="button button-primary" data-action="confirm-offer" data-id="${id}">Xác nhận mô phỏng</button></div>`);
}
function sellPlayer(id,target='club'){
  const p=players.find(x=>x.id===id);if(!p)return;
  const suggested=target==='legacy'?20000000000:5000000000;
  showModal('Bán cầu thủ mô phỏng',`<p>Bạn đang đưa <strong>${esc(p.name)}</strong> ra khỏi đội hình. Mức thu bên dưới chỉ là tiền bán do trò chơi mô phỏng, không phải giao dịch thật.</p><div class="form-group"><label for="sale-fee">Khoản thu mô phỏng (₫)</label><input id="sale-fee" type="number" min="0" value="${suggested}"></div><div class="notice" style="margin-top:12px">Thao tác này chỉ cập nhật ngân sách và đội hình của bản lưu sự nghiệp.</div><div class="form-actions"><button class="button button-quiet" data-action="close-modal">Hủy</button><button class="button button-primary" data-action="confirm-sale" data-id="${id}" data-target="${target}">Xác nhận bán mô phỏng</button></div>`);
}
function confirmSale(id,target='club'){
  const p=players.find(x=>x.id===id);if(!p)return;const fee=Number($('#sale-fee').value);
  if(!Number.isFinite(fee)||fee<0){notify('Vui lòng nhập khoản thu hợp lệ.','error');return;}
  if(target==='legacy'){state.legacyClub.budget+=fee;state.legacyClub.squad=state.legacyClub.squad.filter(x=>x!==id);if(state.legacyClub.primePlayers)delete state.legacyClub.primePlayers[id];}
  else{state.club.budget+=fee;state.squad=state.squad.filter(x=>x!==id);}
  logEvent('Hoàn tất giao dịch bán mô phỏng',`${p.name} được bán với khoản thu ${compactMoney(fee)} trong trò chơi.`,'⇄');saveLocal(false);closeModal();renderPage();notify('Đã cập nhật giao dịch bán trong sự nghiệp.');
}

function confirmOffer(id){
  const p=players.find(x=>x.id===id);if(!p)return;
  const fee=Number($('#offer-fee').value),wage=Number($('#offer-wage').value),term=$('#offer-term').value;
  if(!Number.isFinite(fee)||fee<0||!Number.isFinite(wage)||wage<0){notify('Vui lòng nhập mức phí và tiền lương hợp lệ.','error');return;}
  if(fee>state.club.budget){notify('Ngân sách mô phỏng không đủ cho đề nghị này.','error');return;}
  state.club.budget-=fee;state.finance.transferSpend+=fee;state.club.wage+=wage;
  if(!state.squad.includes(id))state.squad.push(id);
  logEvent('Hoàn tất giao dịch mô phỏng',`${p.name} được thêm vào đội hình với phí ${compactMoney(fee)} và hợp đồng ${term}.`,'⇄');
  saveLocal(false);closeModal();renderPage();notify('Đã ghi nhận giao dịch trong sự nghiệp mô phỏng.');
}
function nextDay(days=1){
  if(state.career.paused){notify('Thời gian sự nghiệp đang tạm dừng.','error');return;}
  for(let i=0;i<days;i++){
    const date=new Date(`${state.career.date}T12:00:00`);date.setDate(date.getDate()+1);state.career.date=date.toISOString().slice(0,10);state.career.day++;
    if(date.getDay()===1)state.career.week++;
    if(date.getMonth()===6&&date.getDate()===1){state.career.seasonNumber++;state.career.season=`${date.getFullYear()}–${date.getFullYear()+1}`;logEvent('Bắt đầu mùa giải mới',`Mùa ${state.career.season} đã bắt đầu trong sự nghiệp mô phỏng.`,'◷');}
  }
  logEvent('Thời gian sự nghiệp đã tiến lên',`Đã chuyển tới ngày ${dateVi(state.career.date)} trong trò chơi.`,'◷');saveLocal(false);renderPage();notify(`Đã tiến tới ${dateVi(state.career.date)}.`);
}
function simulateMatch(){
  const m=state.match;const team=activeTeamData();if(m.finished){notify('Trận đấu đã kết thúc. Hãy tạo trận đấu mới.','error');return;}
  if(!m.started){m.started=true;m.minute=0;m.home=0;m.away=0;m.events=[];logEvent('Bắt đầu trận đấu mô phỏng',`${team.name} gặp ${selectedOpponent}.`,'⚽');}
  const steps=[
    {title:'Tấn công nguy hiểm',detail:'Đội nhà tổ chức pha phối hợp ở hành lang trong.',icon:'↗',min:12},
    {title:'Cú sút trúng đích',detail:'Thủ môn đối phương phải thực hiện pha cứu thua.',icon:'◉',min:27},
    {title:'Bàn thắng',detail:'Đội nhà tận dụng cơ hội và ghi bàn trong mô phỏng.',icon:'⚽',min:41},
    {title:'Phạt góc',detail:'Đội khách được hưởng quả phạt góc.',icon:'⌁',min:58},
    {title:'Thay người',detail:'Huấn luyện viên điều chỉnh nhân sự.',icon:'⇄',min:66},
    {title:'Bàn thắng',detail:'Đội khách ghi bàn từ tình huống phối hợp.',icon:'⚽',min:79},
    {title:'Kết thúc trận đấu',detail:'Trọng tài thổi còi kết thúc trận đấu mô phỏng.',icon:'✓',min:90}
  ];
  const next=steps.find(e=>e.min>m.minute)||steps[steps.length-1];
  m.minute=next.min;
  if(next.title==='Bàn thắng'){
    const isHome=(m.events.filter(e=>e.title==='Bàn thắng').length%2===0);if(isHome)m.home++;else m.away++;
  }
  if(next.title==='Cú sút trúng đích'){m.shots++;m.onTarget++;}
  if(next.title==='Tấn công nguy hiểm')m.shots++;
  m.possession=Math.max(35,Math.min(70,50+(Math.random()*16-8)|0));
  m.events.push({minute:m.minute,title:next.title,detail:next.detail,icon:next.icon});
  if(m.minute>=90){m.finished=true;state.results.unshift({home:m.home,away:m.away,homeName:team.name,opponent:selectedOpponent,date:dateVi(state.career.date)});state.finance.income+=Math.max(2000000000,Math.round(state.stadium.capacity*100000));logEvent('Kết thúc trận đấu mô phỏng',`${team.name} ${m.home}–${m.away} ${selectedOpponent}. Kết quả chỉ thuộc trò chơi.`,'✓');}
  saveLocal(false);renderPage();notify(next.title==='Bàn thắng'?'Có bàn thắng trong trận mô phỏng!':'Đã cập nhật diễn biến trận đấu.');
}
function resetMatch(){state.match={...defaultState().match};saveLocal(false);renderPage();notify('Đã tạo trạng thái trận đấu mới.');}
function upgradeStadium(part){
  const labels={roof:'Mái che',pitch:'Mặt cỏ',lights:'Hệ thống chiếu sáng',vip:'Khu VIP',medical:'Trung tâm y tế',training:'Trung tâm huấn luyện'};
  const cost=12000000000+(state.stadium[part]*8000000000);
  if(state.club.budget<cost){notify('Ngân sách không đủ để nâng cấp hạng mục này.','error');return;}
  state.club.budget-=cost;state.stadium[part]++;state.stadium.level=Math.min(10,Math.floor(Object.keys(labels).reduce((s,k)=>s+state.stadium[k],0)/6));state.stadium.capacity+=part==='vip'?300:part==='roof'?500:100;
  state.finance.expense+=cost;logEvent('Nâng cấp sân vận động',`${labels[part]} được nâng lên cấp ${state.stadium[part]} với chi phí mô phỏng ${compactMoney(cost)}.`,'▥');saveLocal(false);renderPage();notify('Đã nâng cấp cơ sở vật chất trong trò chơi.');
}
function scheduleCloudAutosave(){
  if(!cloudUser || !cloudClient || !state.cloudSaveId || applyingCloudState) return;
  clearTimeout(cloudAutoSaveTimer);
  cloudAutoSaveTimer = setTimeout(()=>{
    if(cloudSaveInProgress){ scheduleCloudAutosave(); return; }
    saveCloudCareer({quiet:true});
  }, 2500);
}

function switchCloudAccountState(user){
  if(!user) return;
  if(state.cloudOwnerId && state.cloudOwnerId!==user.id){
    state=defaultState();
    try{localStorage.setItem('transferhub-state-v1',JSON.stringify(state));}catch{}
  }
  state.cloudOwnerId=user.id;
}

function currentCloudSaveName(){
  return ($('#cloud-save-name')?.value || state.cloudSaveName || 'Sự nghiệp mới').trim().slice(0,80) || 'Sự nghiệp mới';
}

async function saveCloudCareer({quiet=false, forceNew=false, manualBackup=false}={}){
  if(!cloudClient || !cloudUser){ if(!quiet) notify('Hãy đăng nhập trước khi lưu sự nghiệp lên đám mây.','error'); return; }
  if(cloudSaveInProgress) return;
  cloudSaveInProgress = true;
  try{
    if(forceNew || !state.cloudSaveId){
      if(cloudSaves.length>=10){notify('Bạn đã dùng hết 10 ô lưu. Hãy cập nhật hoặc xóa một ô trước khi tạo ô mới.','error');return;}
      state.cloudSaveId = crypto.randomUUID();
    }
    state.cloudOwnerId = cloudUser.id;
    state.cloudSaveName = currentCloudSaveName();
    const snapshot = JSON.parse(JSON.stringify(state));
    const row = { id:state.cloudSaveId, user_id:cloudUser.id, save_name:state.cloudSaveName, state:snapshot };
    const { error } = await cloudClient.from('transferhub_saves').upsert(row, { onConflict:'id' });
    if(error) throw error;
    state.cloudSaveId = row.id;
    try{localStorage.setItem('transferhub-state-v1',JSON.stringify(state));}catch{}
    await loadCloudSaves();
    try{if(manualBackup) await createR2Backup(true); else await createR2Backup(false);}catch(backupError){console.warn('Sao lưu độc lập chưa thành công:',backupError);if(manualBackup)notify('Đã lưu vào Supabase nhưng chưa tạo được bản sao R2: '+(backupError.message||'Lỗi kết nối.'),'error');}
    if(!quiet && !manualBackup) notify('Đã lưu sự nghiệp vào tài khoản của bạn.');
  }catch(error){
    console.error('Lỗi lưu sự nghiệp đám mây:',error);
    if(!quiet) notify(cloudErrorMessage(error,'lưu sự nghiệp lên đám mây'),'error');
  }finally{ cloudSaveInProgress = false; }
}

async function loadCloudSaves(){
  if(!cloudClient || !cloudUser) return;
  const { data, error } = await cloudClient.from('transferhub_saves').select('id,save_name,updated_at').order('updated_at',{ascending:false}).limit(10);
  if(error) throw error;
  cloudSaves = data || [];
  renderPage();
}

async function deleteCloudCareer(id){
  if(!cloudClient || !cloudUser) return;
  if(!window.confirm('Bạn có chắc muốn xóa bản sự nghiệp này khỏi tài khoản? Thao tác này không thể hoàn tác.')) return;
  try{
    const {error}=await cloudClient.from('transferhub_saves').delete().eq('id',id);
    if(error) throw error;
    if(state.cloudSaveId===id){state.cloudSaveId=null;state.cloudSaveName='Sự nghiệp mới';state.cloudOwnerId=cloudUser.id;cloudBackups=[];try{localStorage.setItem('transferhub-state-v1',JSON.stringify(state));}catch{}}
    await loadCloudSaves();
    notify('Đã xóa bản sự nghiệp khỏi tài khoản.');
  }catch(error){notify(cloudErrorMessage(error,'xóa bản sự nghiệp'),'error');}
}

async function loadCloudCareer(id){
  if(!cloudClient || !cloudUser) return;
  try{
    const { data, error } = await cloudClient.from('transferhub_saves').select('id,save_name,state').eq('id',id).single();
    if(error) throw error;
    applyingCloudState = true;
    state = { ...defaultState(), ...data.state, cloudSaveId:data.id, cloudSaveName:data.save_name, cloudOwnerId:cloudUser.id };
    saveLocal(false);
    applyingCloudState = false;
    renderPage();
    notify('Đã tải và khôi phục sự nghiệp từ đám mây.');
  }catch(error){ applyingCloudState=false; notify(cloudErrorMessage(error,'tải bản sự nghiệp'),'error'); }
}

async function createR2Backup(force){
  if(!cloudConfig.backup?.configured || !cloudSession?.access_token || !state.cloudSaveId) return;
  const storageKey = `transferhub-r2-backup-${cloudUser.id}-${state.cloudSaveId}`;
  const last = Number(localStorage.getItem(storageKey) || 0);
  if(!force && Date.now()-last < 24*60*60*1000) return;
  const response = await fetch('/api/backups', {
    method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${cloudSession.access_token}`},
    body:JSON.stringify({saveId:state.cloudSaveId,saveName:state.cloudSaveName,data:state,force:Boolean(force)})
  });
  const payload = await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(payload.message || 'Không thể tạo bản sao dự phòng.');
  localStorage.setItem(storageKey,String(Date.now()));
  await loadR2Backups();
  if(force) notify('Đã tạo bản sao dự phòng độc lập.');
}

async function loadR2Backups(){
  if(!cloudConfig.backup?.configured || !cloudSession?.access_token || !state.cloudSaveId){ cloudBackups=[]; return; }
  const response = await fetch(`/api/backups?saveId=${encodeURIComponent(state.cloudSaveId)}`, {headers:{'Authorization':`Bearer ${cloudSession.access_token}`}});
  const payload = await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(payload.message || 'Không thể tải danh sách bản sao dự phòng.');
  cloudBackups = payload.backups || [];
  renderPage();
}

async function restoreR2Backup(key){
  if(!cloudClient || !cloudUser || !cloudSession?.access_token) return;
  try{
    const response=await fetch('/api/backups/restore',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${cloudSession.access_token}`},body:JSON.stringify({key})});
    const payload=await response.json();if(!response.ok)throw new Error(payload.message||'Không thể khôi phục bản sao.');
    const backup=payload.backup;
    const row={id:backup.saveId,user_id:cloudUser.id,save_name:backup.saveName||'Sự nghiệp khôi phục',state:{...backup.data,cloudSaveId:backup.saveId,cloudSaveName:backup.saveName||'Sự nghiệp khôi phục',cloudOwnerId:cloudUser.id}};
    const {error}=await cloudClient.from('transferhub_saves').upsert(row,{onConflict:'id'});if(error)throw error;
    await loadCloudCareer(row.id);
    await loadR2Backups();
    notify('Đã khôi phục bản sao dự phòng vào danh sách sự nghiệp.');
  }catch(error){notify(cloudErrorMessage(error,'khôi phục bản sao dự phòng'),'error');}
}

async function initCloudStorage(){
  try{
    const response=await fetch('/api/config');
    cloudConfig=await response.json();
    if(!cloudConfig.supabase?.configured){renderPage();return;}
    if(!window.supabase?.createClient){notify('Không tải được thư viện tài khoản. Hãy kiểm tra kết nối mạng.','error');renderPage();return;}
    cloudClient=window.supabase.createClient(cloudConfig.supabase.url,cloudConfig.supabase.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    const {data:{session}}=await cloudClient.auth.getSession();
    cloudSession=session;cloudUser=session?.user||null;
    if(cloudUser){
      switchCloudAccountState(cloudUser);
      await loadCloudSaves().catch(()=>{});
      await loadR2Backups().catch(()=>{});
    }
    cloudClient.auth.onAuthStateChange((_event,session)=>{
      cloudSession=session;cloudUser=session?.user||null;
      // Không chờ truy vấn dữ liệu ngay trong callback xác thực để tránh khóa phiên Supabase.
      setTimeout(async()=>{
        if(cloudUser){
          switchCloudAccountState(cloudUser);
          await loadCloudSaves().catch(error=>notify(cloudErrorMessage(error,'tải danh sách sự nghiệp'),'error'));
          await loadR2Backups().catch(()=>{});
        }else{cloudSaves=[];cloudBackups=[];}
        renderPage();
      },0);
    });
    renderPage();
  }catch(error){console.error('Không thể khởi tạo lưu trữ đám mây:',error);}
}

async function cloudAuth(mode){
  if(!cloudClient) return notify('Dịch vụ tài khoản chưa được cấu hình.','error');
  const email=$('#cloud-email')?.value.trim();
  const password=$('#cloud-password')?.value||'';
  const displayName=$('#cloud-display-name')?.value.trim()||'';
  if(!email || password.length<8) return notify('Hãy nhập thư điện tử và mật khẩu có ít nhất 8 ký tự.','error');
  try{
    const result = mode==='signup'
      ? await cloudClient.auth.signUp({email,password,options:{data:{display_name:displayName||email.split('@')[0]},emailRedirectTo:window.location.origin}})
      : await cloudClient.auth.signInWithPassword({email,password});
    if(result.error) throw result.error;
    if(mode==='signup' && !result.data.session){notify('Đã tạo tài khoản. Hãy kiểm tra thư điện tử để xác nhận trước khi đăng nhập.');}
    else notify('Đăng nhập thành công.');
  }catch(error){notify(cloudErrorMessage(error,'xác thực tài khoản'),'error');}
}

async function refreshProvider(){
  try{const response=await fetch('/api/provider/status');providerStatus=await response.json();renderPage();notify(providerStatus.configured?'Máy chủ đã cấu hình nguồn dữ liệu.':'Chưa tìm thấy khóa dữ liệu trên máy chủ.','success');}
  catch{notify('Không thể kiểm tra trạng thái nguồn dữ liệu.','error');}
}
function handleClick(event){
  const route=event.target.closest('[data-route]');if(route){go(route.dataset.route);return;}
  const button=event.target.closest('[data-action]');if(!button)return;
  const {action,id}=button.dataset;
  switch(action){
    case 'cloud-signin':cloudAuth('signin');break;
    case 'cloud-signup':cloudAuth('signup');break;
    case 'cloud-signout':if(cloudClient)cloudClient.auth.signOut().then(()=>notify('Đã đăng xuất tài khoản.')).catch(e=>notify(e.message,'error'));break;
    case 'cloud-save':saveCloudCareer();break;
    case 'cloud-save-new':saveCloudCareer({forceNew:true});break;
    case 'cloud-load':loadCloudCareer(id);break;
    case 'cloud-delete':deleteCloudCareer(id);break;
    case 'cloud-refresh':loadCloudSaves().then(loadR2Backups).then(()=>notify('Đã làm mới danh sách bản lưu.')).catch(e=>notify(cloudErrorMessage(e,'làm mới danh sách bản lưu'),'error'));break;
    case 'cloud-backup':if(!cloudConfig.backup?.configured)notify('Kho sao lưu Cloudflare R2 chưa được cấu hình. Bạn vẫn có thể lưu sự nghiệp trên Supabase.','error');else saveCloudCareer({manualBackup:true});break;
    case 'cloud-restore-backup':restoreR2Backup(button.dataset.key);break;
    case 'advance-day':nextDay(1);break;
    case 'advance-week':nextDay(7);break;
    case 'toggle-pause':state.career.paused=!state.career.paused;saveLocal(false);renderPage();notify(state.career.paused?'Đã tạm dừng thời gian sự nghiệp.':'Đã tiếp tục thời gian sự nghiệp.');break;
    case 'add-player':addPlayer(id);break;
    case 'add-legend-player':addPlayer(id,'legacy');break;
    case 'remove-legend-player':removePlayer(id,'legacy');break;
    case 'toggle-prime':state.legacyClub.primePlayers=state.legacyClub.primePlayers||{};state.legacyClub.primePlayers[id]=!state.legacyClub.primePlayers[id];saveLocal(false);renderPage();notify(state.legacyClub.primePlayers[id]?'Đã chọn phiên bản đỉnh cao mô phỏng.':'Đã bỏ lựa chọn phiên bản đỉnh cao.');break;
    case 'remove-player':removePlayer(id);break;
    case 'national-add':addPlayer(id,'national');break;
    case 'national-remove':removePlayer(id,'national');break;
    case 'offer-player':offerPlayer(id);break;
    case 'sell-player':sellPlayer(id,'club');break;
    case 'sell-legend-player':sellPlayer(id,'legacy');break;
    case 'confirm-sale':confirmSale(id,button.dataset.target||'club');break;
    case 'confirm-offer':confirmOffer(id);break;
    case 'simulate-match':simulateMatch();break;
    case 'switch-team':if(state.activeTeam==='legacy'){state.activeTeam='club';}else if(state.legacyClub.created){state.activeTeam='legacy';}else{notify('Hãy thành lập câu lạc bộ toàn huyền thoại trước.','error');break;}state.match={...defaultState().match};saveLocal(false);renderPage();notify('Đã đổi đội thi đấu.');break;
    case 'reset-match':resetMatch();break;
    case 'save-tactics':state.club.formation=$('#formation-select').value;state.club.style=$('#style-select').value;saveLocal(false);renderPage();notify('Đã lưu sơ đồ và lối chơi.');break;
    case 'save-local':saveLocal();break;
    case 'upgrade-stadium':upgradeStadium(button.dataset.part);break;
    case 'refresh-provider':refreshProvider();break;
    case 'close-modal':closeModal();break;
    case 'copy-legacy-team':if(!state.legacyClub.created){notify('Hãy thành lập câu lạc bộ toàn huyền thoại trước.','error');break;}state.activeTeam='legacy';state.match={...defaultState().match};saveLocal(false);go('matches');notify('Đã chọn câu lạc bộ toàn huyền thoại để thi đấu.');break;
    case 'player-detail':{
      const p=players.find(x=>x.id===id);if(!p)return;
      showModal('Hồ sơ cầu thủ',`<div class="player-cell" style="margin-bottom:14px"><div class="player-avatar" style="width:52px;height:52px;font-size:18px">${initials(p.name)}</div><div><strong style="font-size:12px">${esc(p.name)}</strong><small>${esc(p.nationality)} · ${esc(p.position)}</small></div></div><div class="data-line"><span>Thời kỳ</span><strong>${esc(p.era)}</strong></div><div class="data-line"><span>Ngày sinh và tuổi</span><strong>Chưa đồng bộ</strong></div><div class="data-line"><span>Câu lạc bộ hiện tại / lịch sử</span><strong>Chưa đồng bộ</strong></div><div class="data-line"><span>Đội tuyển quốc gia</span><strong>Chưa đồng bộ</strong></div><div class="data-line"><span>Chiều cao và chân thuận</span><strong>Chưa đồng bộ</strong></div><div class="data-line"><span>Giá trị chuyển nhượng thực tế</span><strong>Chưa xác minh</strong></div><div class="data-line"><span>Phong độ và thể lực</span><strong>Chưa có dữ liệu</strong></div><div class="data-line"><span>Chỉ số tổng quát và tiềm năng</span><strong>Chưa xây dựng bộ mô phỏng</strong></div><div class="data-line"><span>Kỹ năng và vai trò thi đấu</span><strong>Chưa đồng bộ</strong></div><div class="data-line"><span>Thành tích và lịch sử chuyển nhượng</span><strong>Chưa xác minh</strong></div><div class="data-line"><span>Thống kê sự nghiệp</span><strong>Chưa xác minh</strong></div><div class="data-line"><span>Ảnh chân dung</span><strong>Chưa có nguồn ảnh</strong></div><div class="notice" style="margin-top:12px">${esc(p.verification)}. Không sử dụng thông tin chưa xác minh như dữ liệu chính thức.</div><div class="form-actions"><button class="button button-primary" data-action="add-player" data-id="${p.id}">Thêm vào đội hình</button></div>`);
      break;
    }
    case 'assign-slot':{
      if(!state.squad.length){notify('Hãy thêm cầu thủ vào đội trước.','error');go('players');break;}
      const current=state.squad[Number(button.dataset.slot)];const p=players.find(x=>x.id===current);notify(p?`Vị trí ${Number(button.dataset.slot)+1}: ${p.name}`:'Vị trí chưa được gán cầu thủ.');break;
    }
  }
}
function handleSubmit(event){
  event.preventDefault();const id=event.target.id;
  if(id==='club-form'){
    state.club.name=$('#club-name').value.trim()||'Câu lạc bộ của bạn';state.club.country=$('#club-country').value.trim()||'Việt Nam';state.club.league=$('#club-league').value.trim()||'Chưa chọn giải đấu';state.club.stadium=$('#club-stadium').value.trim()||'Sân vận động của bạn';
    logEvent('Cập nhật thông tin câu lạc bộ',`Thông tin của ${state.club.name} đã được lưu.`,'♜');saveLocal(false);renderPage();notify('Đã lưu thông tin câu lạc bộ.');
  }
  if(id==='national-form'){
    state.national.team=$('#national-team').value;state.national.formation=$('#national-formation').value;logEvent('Cập nhật đội tuyển',`Bạn đang quản lý đội tuyển ${state.national.team} trong mô phỏng.`,'⚑');saveLocal(false);renderPage();notify('Đã lưu thông tin đội tuyển.');
  }
  if(id==='scout-form'){
    state.scouting.push({id:uid(),role:$('#scout-role').value,country:$('#scout-country').value.trim(),position:$('#scout-position').value,age:$('#scout-age').value,budget:Number($('#scout-budget').value)||0,type:$('#scout-type').value});saveLocal(false);renderPage();notify('Đã tạo nhiệm vụ tuyển trạch mô phỏng.');
  }
  if(id==='legend-club-form'){
    state.legacyClub.name=$('#legend-name').value.trim()||'Câu lạc bộ huyền thoại';state.legacyClub.country=$('#legend-country').value.trim()||'Việt Nam';state.legacyClub.league=$('#legend-league').value.trim();state.legacyClub.stadium=$('#legend-stadium').value.trim();state.legacyClub.budget=Math.max(0,Number($('#legend-budget').value)||0);state.legacyClub.color=$('#legend-color').value;state.legacyClub.awayColor=$('#legend-away-color').value;state.legacyClub.emblem=$('#legend-emblem').value;state.legacyClub.created=true;logEvent('Thành lập câu lạc bộ toàn huyền thoại',`${state.legacyClub.name} đã được tạo trong sự nghiệp mô phỏng.`,'✦');saveLocal(false);renderPage();notify('Đã lưu câu lạc bộ toàn huyền thoại.');
  }
}
function handleInput(event){
  const id=event.target.id;
  if(id==='player-search'){playerSearch=event.target.value;const cursor=event.target.selectionStart;renderPage();const el=$('#player-search');el?.focus();el?.setSelectionRange(cursor,cursor);}
  if(id==='transfer-search'){transferSearch=event.target.value;const cursor=event.target.selectionStart;renderPage();const el=$('#transfer-search');el?.focus();el?.setSelectionRange(cursor,cursor);}
  if(id==='legend-search'){
    const q=event.target.value.toLocaleLowerCase('vi');$$('#legend-list .profile-card').forEach(card=>card.style.display=card.textContent.toLocaleLowerCase('vi').includes(q)?'flex':'none');
  }
  if(id==='national-search'){
    const q=event.target.value.toLocaleLowerCase('vi');$$('#national-candidates .profile-card').forEach(card=>card.style.display=card.textContent.toLocaleLowerCase('vi').includes(q)?'flex':'none');
  }
}
function handleChange(event){
  const id=event.target.id;
  if(event.target.dataset.playerRole){state.playerRoles=state.playerRoles||{};state.playerRoles[event.target.dataset.playerRole]=event.target.value;saveLocal(false);notify('Đã cập nhật vai trò thi đấu.');}
  if(id==='player-filter'){playerFilter=event.target.value;renderPage();}
  if(id==='transfer-filter'){transferFilter=event.target.value;renderPage();}
  if(id==='formation-select'){state.club.formation=event.target.value;renderPage();}
  if(id==='opponent-select'){selectedOpponent=event.target.value;renderPage();}
  if(id==='speed-select'){state.career.speed=Number(event.target.value);saveLocal(false);notify('Đã cập nhật tốc độ mô phỏng thời gian.');}
}

function init(){
  loadLocal();
  document.addEventListener('click',handleClick);
  document.addEventListener('submit',handleSubmit);
  document.addEventListener('input',handleInput);
  document.addEventListener('change',handleChange);
  $('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  $('#notifications-button').addEventListener('click',()=>showModal('Thông báo',state.events.slice(0,8).map(e=>`<div class="event-item"><div class="event-dot">${e.icon}</div><div class="event-copy"><strong>${esc(e.title)}</strong><small>${esc(e.detail)}</small></div></div>`).join('')||emptyState('♧','Không có thông báo','Thông báo sự nghiệp sẽ xuất hiện tại đây.')));
  $('#modal-backdrop').addEventListener('click',e=>{if(e.target.id==='modal-backdrop')closeModal();});
  fetch('/locales/vi.json').then(r=>r.json()).then(data=>{localeDictionary=data;document.title=`${translate('app.name','TransferHub')} — Quản lý bóng đá`;updateShell();}).catch(()=>{}).finally(()=>refreshPlayers());
  fetch('/api/provider/status').then(r=>r.json()).then(data=>{providerStatus=data;updateShell();}).catch(()=>{});
  initCloudStorage();
  if(!localStorage.getItem('transferhub-welcome-seen')){setTimeout(()=>notify('Chào mừng đến với TransferHub. Tiến trình được lưu trên thiết bị của bạn.'),500);localStorage.setItem('transferhub-welcome-seen','1');}
}
init();
