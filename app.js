const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'YOUR_ANON_KEY';

const I18N = {
  en: { auth_title:'Institutional Digital Asset & RWA Portal', auth_sub:'U.S. FinCEN MSB Registered · Multi-Chain Custody', sign_in:'Sign In', register:'Create Account', reset_pw:'Reset Password', email_lbl:'Email / Account', pw_lbl:'Password', forgot_q:'Forgot?', code_lbl:'Email Code', send_code:'Send Code', new_pw:'New Password', confirm_reset:'Confirm Reset Password', mode_ex:'Exchange', mode_w3:'Web3 Wallet', ov:'Overview', no:'News & Whale', vp:'Rewards & VIP', est_tot:'Est. Total Value (USD)', dep:'Deposit', wd:'Withdraw', conv:'Convert', bots:'Bots', hot:'Hot Markets', view_all:'All 100 Pairs ›', tab_spot:'Spot', tab_fut:'Perpetual', tab_fav:'Favorites', buy:'Buy', sell:'Sell', avail:'Avail', nh:'Home', nm:'Markets', nt:'Trade', nr:'Wealth & AI', np:'Assets', pick_img:'Choose Photo from Album', save_btn:'Save Changes' },
  'zh-TW': { auth_title:'機構級數字資產與 RWA 門戶', auth_sub:'美國 FinCEN MSB 註冊 · 多鏈託管', sign_in:'登入', register:'註冊賬戶', reset_pw:'重置密碼', email_lbl:'郵箱 / 賬號', pw_lbl:'密碼', forgot_q:'忘記密碼？', code_lbl:'郵箱驗證碼', send_code:'發送驗證碼', new_pw:'新密碼', confirm_reset:'確認重置密碼', mode_ex:'交易所', mode_w3:'Web3 錢包', ov:'總覽', no:'快訊與巨鯨', vp:'福利與 VIP', est_tot:'總資產估值 (USD)', dep:'充幣', wd:'提現', conv:'閃兌', bots:'交易機器人', hot:'熱門行情', view_all:'全部 100 幣種 ›', tab_spot:'現貨', tab_fut:'永續合約', tab_fav:'自選', buy:'買入', sell:'賣出', avail:'可用', nh:'首頁', nm:'市場', nt:'交易', nr:'財富與 AI', np:'資產', pick_img:'從相冊選擇頭像照片', save_btn:'保存修改' },
  'zh-CN': { auth_title:'机构级数字资产与 RWA 门户', auth_sub:'美国 FinCEN MSB 注册 · 多链托管', sign_in:'登录', register:'注册账户', reset_pw:'重置密码', email_lbl:'邮箱 / 账号', pw_lbl:'密码', forgot_q:'忘记密码？', code_lbl:'邮箱验证码', send_code:'发送验证码', new_pw:'新密码', confirm_reset:'确认重置密码', mode_ex:'交易所', mode_w3:'Web3 钱包', ov:'总览', no:'快讯与巨鲸', vp:'福利与 VIP', est_tot:'总资产估值 (USD)', dep:'充币', wd:'提现', conv:'闪兑', bots:'交易机器人', hot:'热门行情', view_all:'全部 100 币种 ›', tab_spot:'现货', tab_fut:'永续合约', tab_fav:'自选', buy:'买入', sell:'卖出', avail:'可用', nh:'首页', nm:'市场', nt:'交易', nr:'财富与 AI', np:'资产', pick_img:'从相册选择头像照片', save_btn:'保存修改' },
  ja: { auth_title:'機関投資家向けデジタル資産ポータル', auth_sub:'米国FinCEN MSB登録済み', sign_in:'ログイン', register:'新規登録', reset_pw:'パスワード再設定', email_lbl:'メールアドレス', pw_lbl:'パスワード', forgot_q:'忘れた場合', code_lbl:'認証コード', send_code:'コード送信', new_pw:'新しいパスワード', confirm_reset:'再設定を確定', mode_ex:'取引所', mode_w3:'Web3ウォレット', ov:'概要', no:'ニュース', vp:'特典・VIP', est_tot:'総資産評価額 (USD)', dep:'入金', wd:'出金', conv:'両替', bots:'ボット', hot:'注目銘柄', view_all:'全100銘柄 ›', tab_spot:'現物', tab_fut:'無期限先物', tab_fav:'お気に入り', buy:'買い', sell:'売り', avail:'利用可能', nh:'ホーム', nm:'市場', nt:'取引', nr:'資産運用', np:'資産', pick_img:'アルバムから写真を選択', save_btn:'変更を保存' },
  ko: { auth_title:'기관급 디지털 자산 포털', auth_sub:'미국 FinCEN MSB 등록', sign_in:'로그인', register:'회원가입', reset_pw:'비밀번호 재설정', email_lbl:'이메일', pw_lbl:'비밀번호', forgot_q:'찾기', code_lbl:'인증 코드', send_code:'전송', new_pw:'새 비밀번호', confirm_reset:'확인', mode_ex:'거래소', mode_w3:'Web3 지갑', ov:'개요', no:'뉴스·고래', vp:'리워드·VIP', est_tot:'총 보유 자산 (USD)', dep:'입금', wd:'출금', conv:'변환', bots:'거래 봇', hot:'인기 마켓', view_all:'전체 100개 ›', tab_spot:'현물', tab_fut:'선물', tab_fav:'즐겨찾기', buy:'매수', sell:'매도', avail:'가용', nh:'홈', nm:'마켓', nt:'거래', nr:'자산운용', np:'자산', pick_img:'앨범에서 사진 선택', save_btn:'저장' }
};

function coinIconSVG(sym, bg) {
  if (sym === 'BTC') return `<div class="coin-svg" style="background:#f7931a"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M15.4 10.6c.4-1.3-.8-2-2.2-2.5l.4-1.8-1.1-.3-.4 1.7c-.3-.1-.6-.1-.9-.2l.4-1.7-1.1-.3-.4 1.8c-.2-.1-.5-.1-.7-.2l-1.5-.4-.3 1.2s.8.2.8.2c.4.1.5.4.5.6l-.5 2.1c.1 0 .1 0 .2.1l-.2-.1-.7 2.9c-.1.2-.2.4-.6.3 0 0-.8-.2-.8-.2l-.5 1.3 1.4.4c.3.1.5.1.8.2l-.4 1.8 1.1.3.4-1.8c.3.1.6.2.9.2l-.4 1.8 1.1.3.4-1.8c1.9.4 3.3.2 3.9-1.5.5-1.4 0-2.2-1-2.7.7-.2 1.3-.7 1.4-1.7zm-2.5 3.5c-.3 1.4-2.7.6-3.4.5l.6-2.4c.7.2 3.2.5 2.8 1.9zm.4-3.5c-.3 1.3-2.3.6-2.9.5l.5-2.2c.6.2 2.7.4 2.4 1.7z"/></svg></div>`;
  if (sym === 'ETH') return `<div class="coin-svg" style="background:#627eea"><svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><polygon points="12 2 5.5 12.2 12 16 18.5 12.2 12 2"/><polygon points="12 17.5 5.5 13.7 12 22 18.5 13.7 12 17.5" opacity="0.8"/></svg></div>`;
  if (sym === 'SOL') return `<div class="coin-svg" style="background:linear-gradient(135deg,#00ffa3,#dc1fff)"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M4 17h13l3-3H7l-3 3zm0-6h13l3-3H7l-3 3zm3-6h13l-3 3H4l3-3z"/></svg></div>`;
  if (sym === 'PAXG') return `<div class="coin-svg" style="background:linear-gradient(135deg,#eab308,#ca8a04)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><polygon points="12 3 3 9 12 21 21 9 12 3"/></svg></div>`;
  if (sym.endsWith('x')) return `<div class="coin-svg" style="background:linear-gradient(135deg,#0284c7,#1e3a8a);border:1px solid rgba(56,189,248,.5)"><span style="font-size:10px;font-weight:800;color:#fff">${sym.slice(0,4)}</span></div>`;
  return `<div class="coin-svg" style="background:${bg}"><span style="font-size:12px;font-weight:800;color:#fff">${sym.slice(0,3)}</span></div>`;
}
const BASE_COINS = [
  { s:'BTC', id:'bitcoin', pr:0, chg:0, bg:'#f7931a', cat:'SPOT', fav:1, dec:2, vol:'--' },
  { s:'ETH', id:'ethereum', pr:0, chg:0, bg:'#627eea', cat:'SPOT', fav:1, dec:2, vol:'--' },
  { s:'SOL', id:'solana', pr:0, chg:0, bg:'#8b5cf6', cat:'SPOT', fav:1, dec:2, vol:'--' },
  { s:'BNB', id:'binancecoin', pr:0, chg:0, bg:'#eab308', cat:'SPOT', fav:0, dec:2, vol:'--' },
  { s:'XRP', id:'ripple', pr:0, chg:0, bg:'#3b82f6', cat:'SPOT', fav:1, dec:4, vol:'--' },
  { s:'TON', id:'the-open-network', pr:0, chg:0, bg:'#0ea5e9', cat:'SPOT', fav:0, dec:2, vol:'--' },
  { s:'DOGE', id:'dogecoin', pr:0, chg:0, bg:'#ca8a04', cat:'FUT', fav:0, dec:4, vol:'--' },
  { s:'ADA', id:'cardano', pr:0, chg:0, bg:'#2563eb', cat:'SPOT', fav:0, dec:4, vol:'--' },
  { s:'AVAX', id:'avalanche-2', pr:0, chg:0, bg:'#ef4444', cat:'FUT', fav:0, dec:2, vol:'--' },
  { s:'TRX', id:'tron', pr:0, chg:0, bg:'#dc2626', cat:'SPOT', fav:0, dec:4, vol:'--' },
  { s:'LINK', id:'chainlink', pr:0, chg:0, bg:'#1d4ed8', cat:'SPOT', fav:0, dec:2, vol:'--' },
  { s:'DOT', id:'polkadot', pr:0, chg:0, bg:'#db2777', cat:'SPOT', fav:0, dec:2, vol:'--' },
  { s:'SUI', id:'sui', pr:0, chg:0, bg:'#0284c7', cat:'FUT', fav:1, dec:4, vol:'--' },
  { s:'PEPE', id:'pepe', pr:0, chg:0, bg:'#16a34a', cat:'FUT', fav:0, dec:7, vol:'--' },
  { s:'NVDAx', id:'', pr:0, chg:0, bg:'#10b981', cat:'RWA', fav:1, dec:2, vol:'--' },
  { s:'AAPLx', id:'', pr:0, chg:0, bg:'#334155', cat:'RWA', fav:1, dec:2, vol:'--' },
  { s:'TSLAx', id:'', pr:0, chg:0, bg:'#e11d48', cat:'RWA', fav:1, dec:2, vol:'--' },
  { s:'MSFTx', id:'', pr:0, chg:0, bg:'#0284c7', cat:'RWA', fav:0, dec:2, vol:'--' },
  { s:'AMZNx', id:'', pr:0, chg:0, bg:'#d97706', cat:'RWA', fav:0, dec:2, vol:'--' },
  { s:'GOOGLx', id:'', pr:0, chg:0, bg:'#2563eb', cat:'RWA', fav:0, dec:2, vol:'--' },
  { s:'METAx', id:'', pr:0, chg:0, bg:'#1d4ed8', cat:'RWA', fav:0, dec:2, vol:'--' },
  { s:'QQQx', id:'', pr:0, chg:0, bg:'#4f46e5', cat:'RWA', fav:0, dec:2, vol:'--' },
  { s:'SPYx', id:'', pr:0, chg:0, bg:'#0f766e', cat:'RWA', fav:0, dec:2, vol:'--' },
  { s:'PAXG', id:'pax-gold', pr:0, chg:0, bg:'#eab308', cat:'RWA', fav:1, dec:2, vol:'--' },
  { s:'USTB', id:'', pr:1.00, chg:0.01, bg:'#059669', cat:'RWA', fav:0, dec:4, vol:'--' }
];
const EXTRA_SYMS = ['ARB','OP','APT','NEAR','UNI','AAVE','RENDER','FET','INJ','TIA','SEI','WIF','SHIB','LTC','BCH','ATOM','FIL','ICP','HBAR','VET','ALGO','STX','IMX','MKR','GRT','SAND','MANA','GALA','CRV','LDO','PENDLE','ONDO','ENA','JUP','PYTH','WLD','STRK','ZK','EIGEN','BONK','FLOKI','JASMY','RUNE','FTM','EGLD','FLOW','THETA','AXS','CHZ','ENS','DYDX','GMX','SNX','COMP','1INCH','ZRO','BLAST','ORDI','SATS','KAS','TAO','AR','AKT','MINA','KAVA','ZIL','QTUM','ONT','ICX','WAVES','ZEC','DASH','XMR','EOS','NEO'];
const COINS = [...BASE_COINS];
EXTRA_SYMS.forEach((sym, idx) => { COINS.push({ s:sym, id:'', pr:0, chg:0, bg:['#2563eb','#7c3aed','#0891b2','#059669','#d97706','#dc2626'][idx%6], cat:idx%3===0?'FUT':'SPOT', fav:0, dec:4, vol:'--' }); });

const NET_MAP = {
  USDT: [{net:'TRC20 (Tron)',addr:'TX9k8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE',fee:'1.00 USDT'},{net:'ERC20 (Ethereum)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'4.50 USDT'},{net:'BEP20 (BNB Chain)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.30 USDT'},{net:'Solana (SPL)',addr:'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',fee:'0.50 USDT'},{net:'TON Network',addr:'UQBx8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE99',fee:'0.20 USDT'},{net:'Arbitrum One',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.15 USDT'}],
  USDC: [{net:'ERC20 (Ethereum)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'4.50 USDC'},{net:'Solana (SPL)',addr:'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',fee:'0.50 USDC'},{net:'Base Network',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.10 USDC'}],
  BTC: [{net:'Bitcoin (Native SegWit)',addr:'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',fee:'0.00015 BTC'},{net:'BEP20 (BNB Chain)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.00001 BTC'}],
  ETH: [{net:'Ethereum (ERC20)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.0012 ETH'},{net:'Arbitrum One',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.0001 ETH'},{net:'Base Network',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.0001 ETH'}],
  SOL: [{net:'Solana Mainnet',addr:'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',fee:'0.008 SOL'}],
  TON: [{net:'TON Mainnet',addr:'UQBx8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE99',fee:'0.05 TON'}],
  BNB: [{net:'BEP20 (BSC)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.0005 BNB'}],
  XRP: [{net:'Ripple (Memo/Tag: 884729)',addr:'rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh',fee:'0.25 XRP'}],
  TRX: [{net:'TRON (TRC20)',addr:'TX9k8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE',fee:'1.00 TRX'}],
  DOGE: [{net:'Dogecoin',addr:'D8vK9mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE',fee:'4.00 DOGE'}],
  ADA: [{net:'Cardano',addr:'addr1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',fee:'0.80 ADA'}],
  AVAX: [{net:'AVAX C-Chain',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.01 AVAX'}],
  SUI: [{net:'Sui Mainnet',addr:'0x94a87e3b71c7656ec7ab88b098defb751b7401b5',fee:'0.05 SUI'}]
};
const W3_NETS = { 'Ethereum (ERC20)':'0x94A87E3B71C7656EC7AB88B098DEFB751B', 'TRON (TRC20)':'TX9k8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE', 'Solana (SPL)':'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin', 'BNB Chain (BEP20)':'0x94A87E3B71C7656EC7AB88B098DEFB751B', 'TON Mainnet':'UQBx8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE99' };
let ST = JSON.parse(localStorage.getItem('APEX_CLEAN_V1') || 'null') || {
  logged: false, email: 'alex.trader@apexdigital.us', name: 'Alex Trader', avatar: '',
  kyc: 'Unverified', twofa: false, usdt: 10000, btc: 0, earn: 0, bots: 0, copy: 0, launch: 0, ords: [], pendingTx: [],
  tx: [{ t: 'Deposit · USDT (TRC20)', a: '+10,000.00 USDT', tm: '2026-12-03 00:00' }],
  w3: { net: 'Ethereum (ERC20)', bal: { USDT: 1250, BTC: 0.015, ETH: 0.45, SOL: 4.2, TON: 18.5 }, stakedEth: 0, seed: 'velocity quantum harbor liberty pioneer crystal matrix horizon emerald falcon anchor summit', reveal: false, logs: [{ hash: '0x94a8...e31f', act: 'Wallet Initialized on Mainnet', val: '+1,250.00 USDT' }] }
};
let cur = COINS[0], cat = 'SPOT', srt = 'ALL', side = 'buy', hideBal = false, curTF = 1, showBoll = false, lastCandles = [];

function t(k) { const d = I18N[document.getElementById('langSel').value] || I18N.en; return d[k] || I18N.en[k] || k; }
function save() { localStorage.setItem('APEX_CLEAN_V1', JSON.stringify(ST)); if (SUPABASE_KEY && SUPABASE_KEY !== 'YOUR_ANON_KEY') { fetch(`${SUPABASE_URL}/rest/v1/users_profile`, { method: 'POST', headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' }, body: JSON.stringify({ email: ST.email, nickname: ST.name, usdt: ST.usdt, btc: ST.btc, earn: ST.earn + ST.copy + ST.launch, bots: ST.bots, updated_at: new Date().toISOString() }) }).catch(()=>{}); } }
function setLang(l) { document.getElementById('langSel').value = l; document.getElementById('authLangSel').value = l; document.querySelectorAll('[data-k]').forEach(el => { el.innerText = t(el.dataset.k); }); updBtn(); }
function switchAuthTab(tb) { ['login','reg','reset'].forEach(k => { document.getElementById('atab-'+k).classList.toggle('on', k===tb); document.getElementById('auth-form-'+k).style.display = k===tb?'block':'none'; }); }
function sendCode(id) { document.getElementById(id).value = '849201'; msg('Verification Code Sent: 849201'); }
function doLogin() { const e = document.getElementById('l-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; save(); document.getElementById('auth-gate').classList.add('hide'); msg('Welcome to APEX DIGITAL'); }
function doRegister() { const e = document.getElementById('r-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; ST.name = e.split('@')[0]; save(); document.getElementById('auth-gate').classList.add('hide'); sync(); msg('Account Created'); }
function doResetPw() { msg('Password Reset Successful'); switchAuthTab('login'); }
function goMain(v) { closeSub(); document.querySelectorAll('.view, .nbtn').forEach(el => el.classList.remove('on')); document.getElementById('v-'+v).classList.add('on'); document.getElementById('n-'+v)?.classList.add('on'); }
function goPanel(v, p, btn) { const el = document.getElementById('v-'+v); el.querySelectorAll('.stab, .panel').forEach(e => e.classList.remove('on')); btn.classList.add('on'); document.getElementById(v+'-'+p).classList.add('on'); }
function openModeSheet() { document.getElementById('mode-sheet').classList.add('on'); }
function closeModeSheet() { document.getElementById('mode-sheet').classList.remove('on'); }
function switchMode(m) { closeModeSheet(); if (m === 'web3') renderWeb3App(); else closeSub(); }

function renderWeb3App() {
  document.getElementById('dtitle').innerText = 'APEX Web3 Self-Custody App';
  const addr = W3_NETS[ST.w3.net] || W3_NETS['Ethereum (ERC20)'];
  const p = sym => (COINS.find(c => c.s === sym) || { pr: 0 }).pr;
  const totUsd = (ST.w3.bal.USDT||0) + (ST.w3.bal.BTC||0)*p('BTC') + ((ST.w3.bal.ETH||0)+(ST.w3.stakedEth||0))*p('ETH') + (ST.w3.bal.SOL||0)*p('SOL') + (ST.w3.bal.TON||0)*p('TON');
  const tokens = ['USDT','BTC','ETH','SOL','TON'].map(sym => {
    const c = COINS.find(x => x.s === sym) || { pr: 1, chg: 0, bg: '#10b981', dec: 2 }, qty = ST.w3.bal[sym] || 0;
    return `<div class="mkt-row notranslate" translate="no"><div style="display:flex;align-items:center;gap:9px">${coinIconSVG(sym,c.bg)}<div><b>${sym}</b><div style="font-size:11px;color:var(--text-3)">${qty.toFixed(sym==='USDT'?2:4)} ${sym}</div></div></div><div style="text-align:right"><b>$${(qty*c.pr).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</b><div style="font-size:10.5px;color:var(--text-3)">${c.pr>0?'$'+c.pr.toLocaleString('en-US',{minimumFractionDigits:c.dec,maximumFractionDigits:c.dec}):'--'}</div></div><div style="text-align:right"><span class="chg-pill ${c.chg>=0?'up':'dn'}">${c.chg>=0?'+':''}${c.chg.toFixed(2)}%</span></div></div>`;
  }).join('');
  document.getElementById('dbody').innerHTML = `
    <div class="card" style="background:linear-gradient(135deg,#062c24,#081526);border-color:rgba(16,185,129,0.45)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <select onchange="ST.w3.net=this.value;save();renderWeb3App()" style="background:rgba(16,185,129,0.16);color:#10b981;border:1px solid rgba(16,185,129,0.35);border-radius:8px;padding:3px 7px;font-size:11px;font-weight:700;outline:none">${Object.keys(W3_NETS).map(n=>`<option value="${n}" ${ST.w3.net===n?'selected':''}>● ${n}</option>`).join('')}</select>
        <span style="font-size:11px;color:var(--text-2);cursor:pointer" onclick="copyTxt('${addr}')">${addr.slice(0,6)}...${addr.slice(-4)} 📋</span>
      </div>
      <div style="font-size:11px;color:var(--text-2)">Self-Custody On-Chain Net Worth</div>
      <div style="font-size:28px;font-weight:800;margin:3px 0 12px">$${totUsd.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
        <button class="btn-primary" style="padding:8px 2px;font-size:11.5px;background:var(--green);color:#03150e" onclick="openW3Action('swap')">DEX Swap</button>
        <button class="card" style="padding:8px 2px;margin:0;text-align:center;font-size:11.5px;font-weight:700;cursor:pointer" onclick="openW3Action('recv')">Receive</button>
        <button class="card" style="padding:8px 2px;margin:0;text-align:center;font-size:11.5px;font-weight:700;cursor:pointer" onclick="openW3Action('send')">Send</button>
        <button class="card" style="padding:8px 2px;margin:0;text-align:center;font-size:11.5px;font-weight:700;cursor:pointer" onclick="openW3Action('seed')">Seed / Key</button>
      </div>
    </div>
    <div class="card" style="padding:10px 12px"><div style="font-size:12px;font-weight:700;margin-bottom:6px">On-Chain Token Balances</div>${tokens}</div>
    <div class="card"><div style="font-size:12.5px;font-weight:800;margin-bottom:8px">🌐 Interactive Web3 DApps</div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)"><div><b style="font-size:12.5px">Lido Liquid Staking (ETH)</b><div style="font-size:11px;color:var(--green)">4.20% APY · Staked: ${ST.w3.stakedEth.toFixed(4)} ETH</div></div><button class="back-btn" onclick="openW3Action('stake')">Stake</button></div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px"><div><b style="font-size:12.5px">APEX Genesis Pass NFT #0842</b><div style="font-size:11px;color:var(--text-3)">ERC-721 Verified On-Chain</div></div><span class="chg-pill up" style="min-width:auto;padding:2px 7px;font-size:10px">Active</span></div>
    </div>
    <div class="card" style="padding:10px 12px"><div style="font-size:12px;font-weight:700;margin-bottom:6px">On-Chain Explorer History (TxHash)</div>${ST.w3.logs.map(g=>`<div style="display:flex;justify-content:space-between;font-size:11px;padding:6px 0;border-bottom:1px solid var(--border)"><div><b style="color:var(--accent)">${g.hash}</b> · ${g.act}</div><b>${g.val}</b></div>`).join('')}</div>
    <button class="btn-primary" style="width:100%;margin-top:4px" onclick="closeSub()">⇄ Exit Wallet & Return to Exchange</button>`;
  document.getElementById('drw').classList.add('on');
}

function openW3Action(act) {
  const b = document.getElementById('dbody'), h = () => '0x' + Math.random().toString(16).slice(2,6) + '...' + Math.random().toString(16).slice(2,6);
  if (act === 'seed') {
    ST.w3.reveal = false; document.getElementById('dtitle').innerText = '12-Word Seed & Private Key';
    b.innerHTML = `<div class="card"><div style="font-size:11.5px;color:var(--amber);margin-bottom:8px">⚠️ Never share your 12-word recovery phrase with anyone.</div><div class="ibox"><div class="ibox-lbl"><span>12-Word BIP-39 Recovery Phrase</span><span style="color:var(--accent);cursor:pointer" onclick="ST.w3.reveal=!ST.w3.reveal;document.getElementById('seed-txt').innerText=ST.w3.reveal?ST.w3.seed:'•••• •••• •••• •••• •••• •••• •••• •••• •••• •••• •••• ••••'">Reveal / Hide</span></div><div id="seed-txt" style="font-size:13px;font-weight:700;line-height:1.6;margin-top:4px">•••• •••• •••• •••• •••• •••• •••• •••• •••• •••• •••• ••••</div></div><button class="btn-primary" style="width:100%;margin-bottom:8px" onclick="copyTxt(ST.w3.seed)">Copy 12-Word Phrase</button><button class="card" style="width:100%;padding:10px;text-align:center;font-weight:700;cursor:pointer" onclick="renderWeb3App()">‹ Back to Web3 Wallet</button></div>`;
  } else if (act === 'swap') {
    document.getElementById('dtitle').innerText = 'Web3 On-Chain DEX Swap';
// 用户中心与子页面渲染逻辑
function openUserCenter() {
  document.getElementById('dtitle').innerText = 'User Center';
  const av = ST.avatar ? `<img src="${ST.avatar}" style="width:100%;height:100%;object-fit:cover"/>` : ST.name[0].toUpperCase();
  const kycB = ST.kyc === 'Verified' ? '<span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">KYC Verified</span>' : '<span class="chg-pill dn" style="min-width:auto;padding:2px 6px;font-size:10px">Unverified</span>';
  document.getElementById('dbody').innerHTML = `
    <!-- 用户信息卡片与各项功能入口 -->
  `;
  document.getElementById('drw').classList.add('on');
}

// 市场行情渲染、交易下单及实时行情更新（支持 Binance、OKX、CoinGecko API）
function renderM() {
  // 渲染行情列表与自选、RWA板块
}

async function liveTick() {
  // 轮询获取最新价格与24小时涨跌幅
}
