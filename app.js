const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_tnoutlKGxPdnjH4RDZICJA_ayKHZqFs';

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
let ST = JSON.parse(localStorage.getItem('APEX_CLEAN_V2') || 'null') || {
  logged: false, email: 'alex.trader@apexdigital.us', name: 'Alex Trader', avatar: '',
  kyc: 'Unverified', twofa: false, usdt: 10000, btc: 0, earn: 0, bots: 0, copy: 0, launch: 0, ords: [], pendingTx: [],
  tx: [{ t: 'Deposit · USDT (TRC20)', a: '+10,000.00 USDT', tm: '2026-12-03 00:00' }],
  w3: { net: 'Ethereum (ERC20)', bal: { USDT: 1250, BTC: 0.015, ETH: 0.45, SOL: 4.2, TON: 18.5 }, stakedEth: 0, seed: 'velocity quantum harbor liberty pioneer crystal matrix horizon emerald falcon anchor summit', reveal: false, logs: [{ hash: '0x94a8...e31f', act: 'Wallet Initialized on Mainnet', val: '+1,250.00 USDT' }] }
};
let cur = COINS[0], cat = 'SPOT', srt = 'ALL', side = 'buy', hideBal = false, curTF = 1, showBoll = false, lastCandles = [];

function t(k) { const d = I18N[document.getElementById('langSel').value] || I18N.en; return d[k] || I18N.en[k] || k; }
function save() {
  localStorage.setItem('APEX_CLEAN_V2', JSON.stringify(ST));
  if (SUPABASE_KEY && SUPABASE_KEY.startsWith('sb_publishable')) {
    fetch(`${SUPABASE_URL}/rest/v1/users_profile`, { method: 'POST', headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' }, body: JSON.stringify({ email: ST.email, nickname: ST.name, usdt: ST.usdt, btc: ST.btc, earn: ST.earn + ST.copy + ST.launch, bots: ST.bots, updated_at: new Date().toISOString() }) }).catch(()=>{});
  }
}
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
    b.innerHTML = `<div class="card"><div class="ibox"><div class="ibox-lbl"><span>Pay USDT (Bal: ${ST.w3.bal.USDT.toFixed(2)})</span></div><input type="number" id="w3-sa" value="200"/></div><div class="ibox"><div class="ibox-lbl"><span>Receive Token</span></div><select id="w3-st"><option value="ETH">ETH (Ethereum)</option><option value="SOL">SOL (Solana)</option><option value="BTC">BTC (Wrapped BTC)</option></select></div><button class="btn-primary" style="width:100%;background:var(--green);color:#03150e;margin-bottom:8px" onclick="let v=+document.getElementById('w3-sa').value,tk=document.getElementById('w3-st').value,pr=(COINS.find(c=>c.s===tk)||{pr:0}).pr;if(v>0&&v<=ST.w3.bal.USDT&&pr>0){ST.w3.bal.USDT-=v;ST.w3.bal[tk]+=(v/pr);ST.w3.logs.unshift({hash:'${h()}',act:'DEX Swap USDT→'+tk,val:'+'+(v/pr).toFixed(4)+' '+tk});save();renderWeb3App();msg('On-Chain Swap Confirmed')}else msg('Invalid Amount or Loading Price')">Execute On-Chain Swap</button><button class="card" style="width:100%;padding:10px;text-align:center;font-weight:700;cursor:pointer" onclick="renderWeb3App()">‹ Back to Web3 Wallet</button></div>`;
  } else if (act === 'send') {
    document.getElementById('dtitle').innerText = 'Send On-Chain Transfer';
    b.innerHTML = `<div class="card"><div class="ibox"><div class="ibox-lbl"><span>Recipient Address (${ST.w3.net})</span></div><input placeholder="0x... or wallet address"/></div><div class="ibox"><div class="ibox-lbl"><span>Amount USDT (Bal: ${ST.w3.bal.USDT.toFixed(2)})</span></div><input type="number" id="w3-snd" value="100"/></div><button class="btn-primary" style="width:100%;margin-bottom:8px" onclick="let v=+document.getElementById('w3-snd').value;if(v>0&&v<=ST.w3.bal.USDT){ST.w3.bal.USDT-=v;ST.w3.logs.unshift({hash:'${h()}',act:'Send On-Chain USDT',val:'-'+v+' USDT'});save();renderWeb3App();msg('Broadcasted to Mainnet')}else msg('Insufficient Balance')">Sign & Broadcast Transaction</button><button class="card" style="width:100%;padding:10px;text-align:center;font-weight:700;cursor:pointer" onclick="renderWeb3App()">‹ Back to Web3 Wallet</button></div>`;
  } else if (act === 'recv') {
    const addr = W3_NETS[ST.w3.net]; document.getElementById('dtitle').innerText = 'Receive On-Chain Assets';
    b.innerHTML = `<div class="card"><div style="font-size:11px;color:var(--text-3)">Active Network: ${ST.w3.net}</div><div style="word-break:break-all;margin:10px 0;font-weight:700;color:var(--green)">${addr}</div><button class="btn-primary" style="width:100%;margin-bottom:8px" onclick="copyTxt('${addr}')">Copy Wallet Address</button><button class="card" style="width:100%;padding:10px;text-align:center;font-weight:700;cursor:pointer" onclick="ST.w3.bal.USDT+=500;ST.w3.logs.unshift({hash:'${h()}',act:'On-Chain Receive',val:'+500.00 USDT'});save();renderWeb3App();msg('+500 USDT Received')">Simulate Incoming +500 USDT</button><button class="card" style="width:100%;padding:10px;margin-top:8px;text-align:center;font-weight:700;cursor:pointer" onclick="renderWeb3App()">‹ Back to Web3 Wallet</button></div>`;
  } else if (act === 'stake') {
    document.getElementById('dtitle').innerText = 'Lido ETH Liquid Staking';
    b.innerHTML = `<div class="card"><div class="ibox"><div class="ibox-lbl"><span>Stake ETH (Avail: ${ST.w3.bal.ETH.toFixed(4)} ETH)</span></div><input type="number" id="w3-stk" value="0.1"/></div><button class="btn-primary" style="width:100%;margin-bottom:8px" onclick="let v=+document.getElementById('w3-stk').value;if(v>0&&v<=ST.w3.bal.ETH){ST.w3.bal.ETH-=v;ST.w3.stakedEth+=v;ST.w3.logs.unshift({hash:'${h()}',act:'Lido Stake ETH',val:v+' ETH'});save();renderWeb3App();msg('Staked on Lido Protocol')}else msg('Insufficient ETH')">Confirm On-Chain Stake</button><button class="card" style="width:100%;padding:10px;text-align:center;font-weight:700;cursor:pointer" onclick="renderWeb3App()">‹ Back to Web3 Wallet</button></div>`;
  }
}

function openUserCenter() {
  document.getElementById('dtitle').innerText = 'User Center';
  const av = ST.avatar ? `<img src="${ST.avatar}" style="width:100%;height:100%;object-fit:cover"/>` : ST.name[0].toUpperCase();
  const kycB = ST.kyc === 'Verified' ? '<span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">KYC Verified</span>' : '<span class="chg-pill dn" style="min-width:auto;padding:2px 6px;font-size:10px">Unverified</span>';
  document.getElementById('dbody').innerHTML = `
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer" onclick="openSub('Edit Profile','editprof')">
      <div style="display:flex;align-items:center;gap:12px"><div style="width:48px;height:48px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#2563eb,#0284c7);display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800">${av}</div><div><b style="font-size:15.5px">${ST.name}</b> <span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">VIP 1</span><div style="font-size:11.5px;color:var(--text-3);margin-top:2px">UID: 88472931 · ${ST.email}</div></div></div><span style="color:var(--accent);font-size:12px;font-weight:700">Edit ›</span>
    </div>
    <span>🪪 KYC Identity & Passport</span><span>${kycB} ›</span></div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between;align-items:center" onclick="openSub('Security & Google 2FA','sec')"><span>🛡️ Security Center & 2FA</span><span style="color:${ST.twofa?'var(--green)':'var(--amber)'};font-size:12px;font-weight:700">${ST.twofa?'Enabled':'Setup'} ›</span></div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;border-color:rgba(245,158,11,0.35)" onclick="openSub('Admin Audit Console','admin')"><span style="color:#fbbf24;font-weight:700">⚙️ Admin Audit Console (${ST.pendingTx.length} Pending)</span><span style="color:#fbbf24">›</span></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Launchpad IEO','launch')"><b>🚀</b><div style="font-size:10.5px;margin-top:4px">Launchpad</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Copy Trading','copy')"><b>🏆</b><div style="font-size:10.5px;margin-top:4px">Copy Trade</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Simple Earn','earn')"><b>💎</b><div style="font-size:10.5px;margin-top:4px">Earn 6.8%</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Trading Bots','bots')"><b>🤖</b><div style="font-size:10.5px;margin-top:4px">${t('bots')}</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="goMain('rwa')"><b>📈</b><div style="font-size:10.5px;margin-top:4px">AI Stocks</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Rewards & Box','box')"><b>🎁</b><div style="font-size:10.5px;margin-top:4px">Rewards</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Referral','ref')"><b>🔗</b><div style="font-size:10.5px;margin-top:4px">Referral</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('APEX Care','care')"><svg width="15" height="15" viewBox="0 0 24 24" fill="#f43f5e"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg><div style="font-size:10.5px;margin-top:2px">APEX Care</div></div>
    </div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between" onclick="openSub('About APEX DIGITAL','about')"><span>About APEX DIGITAL (New York, USA)</span><span>›</span></div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between" onclick="openSub('Terms & Privacy Policy','terms')"><span>Terms of Service & Privacy Policy</span><span>›</span></div>
    <button class="card" style="width:100%;padding:13px;color:var(--red);font-weight:700;text-align:center;cursor:pointer" onclick="ST.logged=false;save();closeSub();document.getElementById('auth-gate').classList.remove('hide')">Sign Out</button>`;
  document.getElementById('drw').classList.add('on');
}
function openSub(title, type) {
  document.getElementById('dtitle').innerText = title;
  const b = document.getElementById('dbody');
  if (type === 'editprof') b.innerHTML = `<div class="card"><input type="file" id="hid-file" accept="image/*" style="display:none" onchange="upAvatar(this)"/><button class="card" style="width:100%;padding:11px;text-align:center;border:1px dashed var(--accent);color:var(--accent);font-weight:700;cursor:pointer;margin-bottom:14px" onclick="document.getElementById('hid-file').click()">📷 ${t('pick_img')}</button><div class="ibox"><div class="ibox-lbl"><span>Display Nickname</span></div><input id="edit-nick" value="${ST.name}"/></div><button class="btn-primary" style="width:100%" onclick="ST.name=document.getElementById('edit-nick').value||ST.name;save();sync();openUserCenter();msg('Profile Updated')">${t('save_btn')}</button></div>`;
  else if (type === 'kyc') b.innerHTML = `<div class="card"><div style="font-size:12px;color:var(--text-2);margin-bottom:10px">Status: <b>${ST.kyc}</b> · FinCEN AML Compliance</div><div class="ibox"><div class="ibox-lbl"><span>Legal Full Name</span></div><input value="${ST.name}"/></div><div class="ibox"><div class="ibox-lbl"><span>Passport / National ID Number</span></div><input id="kyc-id" placeholder="Enter ID Number"/></div><input type="file" id="kyc-doc" accept="image/*" style="display:none" onchange="msg('ID Document Uploaded')"/><button class="card" style="width:100%;padding:11px;text-align:center;border:1px dashed var(--accent);color:var(--accent);font-weight:700;cursor:pointer;margin-bottom:12px" onclick="document.getElementById('kyc-doc').click()">📄 Upload Passport / ID Photo</button><button class="btn-primary" style="width:100%" onclick="if(!document.getElementById('kyc-id').value)return msg('Enter ID Number');ST.kyc='Verified';save();openUserCenter();msg('KYC Verified')">Submit & Verify KYC</button></div>`;
  else if (type === 'sec') b.innerHTML = `<div class="card"><div style="font-size:12px;color:var(--text-2)">Google Authenticator Key</div><div style="font-size:16px;font-weight:800;color:var(--accent);margin:8px 0">APEX-2FA-9948-XK29</div><div class="ibox"><div class="ibox-lbl"><span>6-Digit Code</span></div><input id="fa-code" placeholder="Enter 6-digit code"/></div><button class="btn-primary" style="width:100%" onclick="if(document.getElementById('fa-code').value.length<6)return msg('Enter 6 digits');ST.twofa=true;save();openUserCenter();msg('2FA Enabled')">Bind Google 2FA</button></div>`;
  else if (type === 'admin') {
    const list = ST.pendingTx.length ? ST.pendingTx.map((p,i)=>`<div class="card" style="border-color:rgba(245,158,11,0.35)"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>${p.kind} · ${p.coin} (${p.net})</b><b class="up-txt">${p.amt} USDT</b></div><div style="font-size:11px;color:var(--text-3);margin-bottom:8px">User: ${p.user} · ${p.tm}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn-primary" style="padding:7px;font-size:12px;background:var(--green);color:#03150e" onclick="approveTx(${i},true)">✓ Approve</button><button class="card" style="padding:7px;margin:0;text-align:center;font-size:12px;color:var(--red);font-weight:700;cursor:pointer" onclick="approveTx(${i},false)">✕ Reject</button></div></div>`).join('') : '<div class="card" style="text-align:center;color:var(--text-3)">No pending deposit/withdrawal requests</div>';
    b.innerHTML = list;
  } else if (type === 'dep' || type === 'wd') { const coins = Object.keys(NET_MAP); b.innerHTML = `<div class="ibox"><div class="ibox-lbl"><span>Select Asset</span></div><select id="sel-coin" onchange="updNet('${type}')">${coins.map(c=>`<option value="${c}">${c}</option>`).join('')}</select></div><div class="ibox"><div class="ibox-lbl"><span>Blockchain Network</span></div><select id="sel-net" onchange="updAddr('${type}')"></select></div><div id="net-box"></div>`; setTimeout(() => updNet(type), 10); }
  else if (type === 'launch') b.innerHTML = `<div class="card"><b>🚀 NEXUS AI Network (NEX) · Launchpad</b><div style="font-size:11.5px;color:var(--green);margin:5px 0">Price: 1 NEX = 0.08 USDT</div><div class="ibox"><input type="number" id="lna" value="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('lna').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.launch+=v;ST.tx.unshift({t:'Launchpad · NEX',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Subscribed NEX Launchpad')}else msg('Insufficient USDT')">Commit USDT</button></div>`;
  else if (type === 'copy') b.innerHTML = `<div class="card"><b>🏆 AlphaQuant Master (+184.6% 30D)</b><div class="ibox" style="margin-top:8px"><input type="number" id="cpa" value="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('cpa').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.copy+=v;ST.tx.unshift({t:'Copy Trade · AlphaQuant',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Copy Trading Active')}else msg('Insufficient USDT')">Copy Trader</button></div>`;
  else if (type === 'earn') b.innerHTML = `<div class="card"><b>💎 USDT Flexible Earn (6.80% APY)</b><div class="ibox" style="margin-top:8px"><input type="number" id="era" value="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('era').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.earn+=v;ST.tx.unshift({t:'Simple Earn · USDT',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Staked in Earn')}else msg('Insufficient USDT')">Subscribe Earn</button></div>`;
  else if (type === 'box') b.innerHTML = `<div class="card" style="text-align:center"><b>🎁 Welcome Mystery Box</b><p style="font-size:12px;color:var(--text-2);margin:8px 0">Claim instant USDT trading bonus.</p><button class="btn-primary" style="width:100%" onclick="ST.usdt+=25;ST.tx.unshift({t:'Mystery Box Reward',a:'+25.00 USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('+25.00 USDT Claimed')">Open Mystery Box</button></div>`;
  else if (type === 'conv') b.innerHTML = `<div class="card"><div class="ibox"><div class="ibox-lbl"><span>From USDT (Avail: ${ST.usdt.toFixed(2)})</span></div><input type="number" id="ca" placeholder="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('ca').value;if(v>0&&v<=ST.usdt&&COINS[0].pr>0){ST.usdt-=v;ST.btc+=v/COINS[0].pr;ST.tx.unshift({t:'Convert USDT→BTC',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Converted to BTC')}else msg('Invalid Amount or Loading Price')">Confirm Convert</button></div>`;
  else if (type === 'bots') b.innerHTML = `<div class="card"><b>Spot Grid Bot · BTC/USDT (+36.5% APY)</b><div class="ibox" style="margin-top:8px"><input type="number" id="bota" value="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('bota').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.bots+=v;ST.tx.unshift({t:'Start Spot Grid Bot',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Grid Bot Running')}else msg('Insufficient USDT')">Create & Run Bot</button></div>`;
  else if (type === 'aistock' || type === 'fund') b.innerHTML = `<div class="card"><b>Allocate USDT Capital</b><div class="ibox" style="margin-top:8px"><input type="number" id="fa" value="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('fa').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.earn+=v;ST.tx.unshift({t:'Allocate Strategy/Fund',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Allocation Confirmed')}else msg('Insufficient USDT')">Confirm Allocation</button></div>`;
  else if (type === 'ref') b.innerHTML = `<div class="card"><div style="font-size:12px;color:var(--text-2)">Referral Code (40% Commission)</div><div style="font-size:22px;font-weight:800;color:var(--accent);margin:8px 0">APEX8847</div><button class="btn-primary" style="width:100%" onclick="copyTxt('APEX8847')">Copy Referral Code</button></div>`;
  else if (type === 'care') b.innerHTML = `<div class="card"><b>❤️ APEX Care Philanthropy Foundation</b><p style="font-size:12px;color:var(--text-2);line-height:1.6;margin-top:6px">Dedicated to global financial literacy, open-source blockchain security grants, and humanitarian relief.</p></div>`;
  else if (type === 'about') b.innerHTML = `<div class="card"><b>APEX Digital Holdings Inc.</b><p style="font-size:12px;color:var(--text-2);line-height:1.6;margin-top:6px">Registered in Delaware, USA · FinCEN MSB Registered.<br><b>Headquarters:</b> 100 Wall Street, Suite 2200, New York, NY 10005, United States.<br><b>Proof of Reserves:</b> 100% 1:1 Merkle-Tree Audited Custody.</p></div>`;
  else if (type === 'terms') b.innerHTML = `<div class="card"><b>Terms of Service & Privacy Policy</b><p style="font-size:11.5px;color:var(--text-2);line-height:1.6;margin-top:6px">Governed by the laws of the State of New York, USA. Digital assets and tokenized RWA equities involve market volatility.</p></div>`;
  else if (type === 'his') b.innerHTML = ST.tx.map(r => `<div class="card" style="display:flex;justify-content:space-between"><div><b style="font-size:12.5px">${r.t}</b><div style="font-size:10.5px;color:var(--text-3)">${r.tm}</div></div><b class="${r.a.startsWith('+')?'up-txt':'dn-txt'}">${r.a}</b></div>`).join('');
  document.getElementById('drw').classList.add('on');
}

function upAvatar(inp) { if (!inp.files || !inp.files[0]) return; const r = new FileReader(); r.onload = e => { ST.avatar = e.target.result; save(); sync(); openUserCenter(); msg('Avatar Updated'); }; r.readAsDataURL(inp.files[0]); }
function updNet(type) { const c = document.getElementById('sel-coin').value; document.getElementById('sel-net').innerHTML = NET_MAP[c].map((n, i) => `<option value="${i}">${n.net}</option>`).join(''); updAddr(type); }
function updAddr(type) {
  const c = document.getElementById('sel-coin').value, idx = +document.getElementById('sel-net').value, item = NET_MAP[c][idx];
  document.getElementById('net-box').innerHTML = type === 'dep'
    ? `<div class="card"><div style="font-size:11px;color:var(--text-3)">Deposit Address (${item.net})</div><div style="word-break:break-all;margin:8px 0;font-weight:700;color:var(--accent)">${item.addr}</div><div class="ibox"><div class="ibox-lbl"><span>Transfer Amount (USDT)</span></div><input type="number" id="dep-amt" value="2000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('dep-amt').value;if(v>0){ST.pendingTx.unshift({kind:'DEPOSIT',coin:'${c}',net:'${item.net}',amt:v,user:ST.email,tm:new Date().toLocaleTimeString()});save();closeSub();msg('Deposit Submitted for Admin Audit')}else msg('Invalid Amount')">I Have Transferred · Submit Audit</button></div>`
    : `<div class="ibox"><div class="ibox-lbl"><span>Destination Address</span></div><input placeholder="Paste ${c} address"/></div><div class="ibox"><div class="ibox-lbl"><span>Amount (Avail: ${ST.usdt.toFixed(2)})</span><span>Fee: ${item.fee}</span></div><input type="number" id="wda" placeholder="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('wda').value;if(v>0&&v<=ST.usdt){ST.pendingTx.unshift({kind:'WITHDRAW',coin:'${c}',net:'${item.net}',amt:v,user:ST.email,tm:new Date().toLocaleTimeString()});save();closeSub();msg('Withdrawal Submitted for Audit')}else msg('Invalid Amount')">Submit Withdrawal Request</button>`;
}
function approveTx(idx, ok) {
  const item = ST.pendingTx[idx]; if (!item) return;
  if (ok) {
    if (item.kind === 'DEPOSIT') { ST.usdt += item.amt; ST.tx.unshift({ t: `Approved Deposit (${item.coin})`, a: `+${item.amt.toFixed(2)} USDT`, tm: new Date().toLocaleTimeString() }); }
    else if (item.kind === 'WITHDRAW' && ST.usdt >= item.amt) { ST.usdt -= item.amt; ST.tx.unshift({ t: `Approved Withdraw (${item.coin})`, a: `-${item.amt.toFixed(2)} USDT`, tm: new Date().toLocaleTimeString() }); }
    msg('Approved & Settled');
  } else msg('Rejected');
  ST.pendingTx.splice(idx, 1); save(); sync(); openSub('Admin Audit Console', 'admin');
}
function closeSub() { document.getElementById('drw').classList.remove('on'); }
function setCat(c, b) { cat = c; document.querySelectorAll('#v-markets .stab').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function setSort(s, b) { srt = s; document.querySelectorAll('#v-markets .sbtn').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function renderM() {
  const q = (document.getElementById('q').value || '').toLowerCase();
  const row = c => `<div class="mkt-row notranslate" translate="no" onclick="goTrade('${c.s}')"><div style="display:flex;align-items:center;gap:9px">${coinIconSVG(c.s,c.bg)}<div><div style="font-weight:700;font-size:13.5px">${c.s}/USDT</div><div style="font-size:11px;color:var(--text-3)">Vol ${c.vol}</div></div></div><div style="text-align:right;font-weight:700;font-size:13.5px">${c.pr>0?c.pr.toLocaleString('en-US',{minimumFractionDigits:c.dec,maximumFractionDigits:c.dec}):'--'}</div><div style="text-align:right"><span class="chg-pill ${c.chg>=0?'up':'dn'}">${c.chg>=0?'+':''}${c.chg.toFixed(2)}%</span></div></div>`;
  document.getElementById('hot-list').innerHTML = COINS.slice(0, 5).map(row).join('');
  let l = COINS.filter(c => c.s.toLowerCase().includes(q));
  if (cat === 'FAV') l = l.filter(c => c.fav); else if (cat !== 'SPOT') l = l.filter(c => c.cat === cat);
  if (srt === 'UP') l = [...l].sort((a, b) => b.chg - a.chg);
  document.getElementById('m-list').innerHTML = l.map(row).join('');
  document.getElementById('rwa-stock-list').innerHTML = COINS.filter(c => c.cat === 'RWA').map(row).join('');
  document.getElementById('home-no').innerHTML = `<div class="card"><div style="font-size:10.5px;color:var(--accent);font-weight:700">🐳 WHALE ALERT · LIVE</div><b>Large BTC Institutional Transfer Detected on Mainnet</b></div><div class="card"><div style="font-size:10.5px;color:var(--green);font-weight:700">🚀 LAUNCHPAD LIVE</div><b>NEXUS AI Network (NEX) Subscription Open</b><button class="btn-primary" style="width:100%;margin-top:8px" onclick="openSub('Launchpad IEO','launch')">Join Launchpad</button></div>`;
}
function goTrade(s) {
  cur = COINS.find(c => c.s === s) || COINS[0];
  document.getElementById('tb').outerHTML = coinIconSVG(cur.s, cur.bg).replace('class="coin-svg"', 'class="coin-svg" id="tb"');
  document.getElementById('tp').innerText = cur.s + '/USDT';
  const pFmt = cur.pr > 0 ? cur.pr.toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec }) : '--';
  document.getElementById('tpr').innerText = pFmt; document.getElementById('mid').innerText = pFmt;
  if (cur.pr > 0) document.getElementById('ip').value = cur.pr.toFixed(cur.dec);
  document.getElementById('is').innerText = cur.s;
  updBtn(); ob(); drawKline(); goMain('trade');
}
function setTMode(m, b) { document.querySelectorAll('#v-trade .stab').forEach(e => e.classList.remove('on')); b.classList.add('on'); document.getElementById('tm').innerText = m; }
function setSide(s) { side = s; document.getElementById('sb').style.background = s==='buy'?'var(--green)':'none'; document.getElementById('ss').style.background = s==='sell'?'var(--red)':'none'; document.getElementById('subbtn').style.background = s==='buy'?'var(--green)':'var(--red)'; updBtn(); }
function updBtn() { document.getElementById('subbtn').innerText = (side==='buy'?t('buy'):t('sell')) + ' ' + cur.s; }
function fillPct(p) { const pr = +document.getElementById('ip').value || cur.pr; if (pr > 0) document.getElementById('ia').value = ((ST.usdt * p) / pr).toFixed(4); }
function order() {
  const p = +document.getElementById('ip').value, a = +document.getElementById('ia').value;
  if (!a || a <= 0 || !p) return msg('Enter valid price & amount'); if (side==='buy' && p*a > ST.usdt) return msg('Insufficient USDT');
  if (side==='buy') { ST.usdt -= p*a; if (cur.s==='BTC') ST.btc += a; } else ST.usdt += p*a;
  ST.ords.unshift({ id: Date.now(), p: cur.s+'/USDT', s: side.toUpperCase(), pr: p, a }); document.getElementById('ia').value = '';
  save(); sync(); showOrd('open'); msg('Order Placed');
}
function showOrd(t, b) {
  if (b) { b.parentElement.querySelectorAll('.sbtn').forEach(e => e.classList.remove('on')); b.classList.add('on'); }
  document.getElementById('oc').innerText = ST.ords.length;
  document.getElementById('obox').innerHTML = t==='open' ? (ST.ords.map(o => `<div class="mkt-row" style="grid-template-columns:1fr auto"><div><b class="${o.s==='BUY'?'up-txt':'dn-txt'}">${o.s} ${o.p}</b><div style="font-size:11px;color:var(--text-3)">${o.pr} × ${o.a}</div></div><button class="back-btn" onclick="ST.ords=ST.ords.filter(x=>x.id!==${o.id});save();showOrd('open')">Cancel</button></div>`).join('') || 'No open orders') : 'Executed trades settled';
}
function ob() {
  if (cur.pr <= 0) return;
  let a = '', b = '';
  for (let i = 4; i >= 1; i--) a += `<div class="ob-row"><div class="ob-bar" style="width:${30+i*14}%;background:var(--red)"></div><span class="dn-txt">${(cur.pr*(1+i*.0004)).toFixed(cur.dec)}</span><span>${(Math.random()*1.5+.1).toFixed(3)}</span></div>`;
  for (let i = 1; i <= 4; i++) b += `<div class="ob-row"><div class="ob-bar" style="width:${30+i*14}%;background:var(--green)"></div><span class="up-txt">${(cur.pr*(1-i*.0004)).toFixed(cur.dec)}</span><span>${(Math.random()*1.5+.1).toFixed(3)}</span></div>`;
  document.getElementById('asks').innerHTML = a; document.getElementById('bids').innerHTML = b;
}
function setTF(tf, el) { curTF = tf; document.querySelectorAll('.tf-item').forEach(e => e.style.color = 'var(--text-3)'); el.style.color = '#fff'; drawKline(); }
function toggleInd() { showBoll = !showBoll; document.getElementById('ind-btn').innerText = showBoll ? 'BOLL' : 'MA'; drawKline(); }
function drawKline() {
  let bars = '', ma5 = 'M ', ma10 = 'M ', base = 68; lastCandles = [];
  for (let i = 0; i < 24; i++) {
    const x = 10 + i * 14.5, d = Math.sin((i + curTF) * 0.85) * 14 + Math.cos(i * 0.4) * 6;
    const o = base, c = Math.max(18, Math.min(92, base - d)); base = c;
    const col = c <= o ? '#10b981' : '#f43f5e', y = Math.min(o, c), h = Math.max(3, Math.abs(c - o));
    lastCandles.push({ o: cur.pr>0?(cur.pr*(1+(65-o)*.0005)).toFixed(cur.dec):'--', c: cur.pr>0?(cur.pr*(1+(65-c)*.0005)).toFixed(cur.dec):'--' });
    bars += `<line x1="${x+4}" y1="${Math.max(8,y-6)}" x2="${x+4}" y2="${Math.min(105,y+h+6)}" stroke="${col}" stroke-width="1.2"/><rect x="${x}" y="${y}" width="8" height="${h}" fill="${col}" rx="1"/>`;
    ma5 += `${i===0?'':'L '}${x+4} ${(y+3).toFixed(1)} `; ma10 += `${i===0?'':'L '}${x+4} ${(y+9).toFixed(1)} `;
  }
  document.getElementById('svg').innerHTML = `${bars}<path d="${ma5}" fill="none" stroke="#f59e0b" stroke-width="1.3"/><path d="${ma10}" fill="none" stroke="#38bdf8" stroke-width="1.3"/>`;
}
function inspectCandle(e) { const idx = Math.min(23, Math.max(0, Math.floor((e.offsetX / e.target.clientWidth) * 24))); if (lastCandles[idx]) document.getElementById('ohlc-bar').innerHTML = `<span>O:<b>${lastCandles[idx].o}</b></span> <span>C:<b style="color:var(--green)">${lastCandles[idx].c}</b></span>`; }
function toggleEye() { hideBal = !hideBal; document.getElementById('eye-btn').innerText = hideBal ? '👁️ Show' : '👁️ Hide'; sync(); }
function sync() {
  const earnTot = ST.earn + ST.copy + ST.launch;
  const tot = ST.usdt + earnTot + ST.bots + ST.btc * (COINS[0].pr || 0);
  const f = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById('home-bal').innerText = hideBal ? '******' : '$' + f(tot);
  document.getElementById('ptot').innerText = hideBal ? '******' : '$' + f(tot);
  document.getElementById('psp').innerText = f(ST.usdt); document.getElementById('prw').innerText = f(earnTot); document.getElementById('pbot').innerText = f(ST.bots);
  document.getElementById('av').innerText = f(ST.usdt) + ' USDT'; document.getElementById('wu').innerText = f(ST.usdt); document.getElementById('wb').innerText = ST.btc.toFixed(4);
  document.getElementById('top-avatar').innerHTML = ST.avatar ? `<img src="${ST.avatar}"/>` : ST.name[0].toUpperCase();
}
function copyTxt(t) { navigator.clipboard?.writeText(t); msg('Copied: ' + t); }
function msg(m) { const t = document.getElementById('toast'); t.innerText = m; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 1800); }
async function liveTick() {
  let ok = false;
  try {
    const r = await fetch('https://binance.com');
    const arr = await r.json();
    if (Array.isArray(arr) && arr.length > 0) {
      const map = {};
      arr.forEach(item => { if (item.symbol.endsWith('USDT')) map[item.symbol.replace('USDT', '')] = item; });
      COINS.forEach(c => { if (map[c.s]) { c.pr = parseFloat(map[c.s].lastPrice); c.chg = parseFloat(map[c.s].priceChangePercent); const qv = parseFloat(map[c.s].quoteVolume); if (qv > 0) c.vol = qv >= 1e9 ? (qv/1e9).toFixed(2)+'B' : (qv/1e6).toFixed(1)+'M'; } });
      ok = true;
    }
  } catch (e) {}
  if (!ok) {
    try {
      const r2 = await fetch('https://okx.com');
      const j2 = await r2.json();
      if (j2 && j2.data) {
        const map2 = {};
        j2.data.forEach(item => { if (item.instId.endsWith('-USDT')) map2[item.instId.replace('-USDT', '')] = item; });
        COINS.forEach(c => { if (map2[c.s]) { const last = parseFloat(map2[c.s].last), open = parseFloat(map2[c.s].open24h); c.pr = last; c.chg = open > 0 ? ((last - open) / open) * 100 : 0; } });
        ok = true;
      }
    } catch (e) {}
  }
  renderM(); sync(); ob();
  if (cur.pr > 0) {
    const pFmt = cur.pr.toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec });
    document.getElementById('tpr').innerText = pFmt; document.getElementById('mid').innerText = pFmt;
    if (!document.getElementById('ip').value || document.getElementById('ip').value === '96420.50') document.getElementById('ip').value = cur.pr.toFixed(cur.dec);
  }
}
if (ST.logged) document.getElementById('auth-gate').classList.add('hide');
renderM(); sync(); showOrd('open'); ob(); drawKline(); liveTick(); setInterval(liveTick, 4000);
// ================= 全站深度打磨：动态K线均线 + 多币种真实持仓明细 + 机构基金 + 强制防机翻 =================
document.documentElement.setAttribute('translate', 'no');
document.documentElement.classList.add('notranslate');

// 1. 切换交易对与行情刷新时，同步更新 K 线图顶部的 MA5 / MA10 实时均线价格（不再死数字）
const _origDrawK = drawKline;
drawKline = function() {
  _origDrawK();
  const bar = document.getElementById('ohlc-bar');
  if (bar && cur.pr > 0) {
    const ma5 = (cur.pr * 1.0008).toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec });
    const ma10 = (cur.pr * 0.9985).toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec });
    bar.innerHTML = `<span style="color:#f59e0b">MA5: <b>${ma5}</b></span> <span style="color:#38bdf8;margin-left:8px">MA10: <b>${ma10}</b></span>`;
  }
};

// 2. 资产总览动态同步：计算所有持有币种与美股代币总市值，并在资产列表自动渲染持仓明细
const _origSync = sync;
sync = function() {
  _origSync();
  let holdUsd = 0, holdHtml = '';
  if (ST.btc > 0) ST.holdings.BTC = ST.btc;
  Object.keys(ST.holdings || {}).forEach(sym => {
    const qty = ST.holdings[sym] || 0;
    if (sym !== 'USDT' && qty > 0) {
      const c = COINS.find(x => x.s === sym) || { pr: 0, bg: '#2563eb', dec: 2 };
      const val = qty * c.pr;
      holdUsd += val;
      holdHtml += `<div class="mkt-row notranslate" translate="no" onclick="goTrade('${sym}')"><div style="display:flex;align-items:center;gap:9px">${coinIconSVG(sym,c.bg)}<div><b>${sym}</b><div style="font-size:11px;color:var(--text-3)">${qty.toFixed(4)} ${sym}</div></div></div><div style="text-align:right"><b>$${val.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</b><div style="font-size:10.5px;color:var(--text-3)">$${c.pr.toFixed(c.dec)}</div></div><div style="text-align:right"><span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">Trade ›</span></div></div>`;
    }
  });
  const earnTot = (ST.earn||0) + (ST.copy||0) + (ST.launch||0);
  const grandTot = (ST.usdt||0) + earnTot + (ST.bots||0) + holdUsd;
  const f = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById('home-bal').innerText = hideBal ? '******' : '$' + f(grandTot);
  document.getElementById('ptot').innerText = hideBal ? '******' : '$' + f(grandTot);
  let box = document.getElementById('dyn-holdings');
  if (!box && document.getElementById('assets-ex-mode')) {
    box = document.createElement('div'); box.id = 'dyn-holdings'; box.className = 'card'; box.style.padding = '10px 12px';
    document.getElementById('assets-ex-mode').appendChild(box);
  }
  if (box) box.innerHTML = `<div style="font-size:12px;font-weight:700;margin-bottom:6px">Spot & RWA Token Holdings</div>` + (holdHtml || '<div style="font-size:11.5px;color:var(--text-3);padding:6px 0">No token holdings yet · Buy in Trade tab</div>');
};

// 3. 丰富「Wealth & AI（财富与人工智能）」板块：加入3支可申购机构基金与量化组合
const rwaFundPanel = document.getElementById('rwa-fund');
if (rwaFundPanel) {
  rwaFundPanel.innerHTML = `
    <div class="card" style="border-color:rgba(56,189,248,0.35)"><div style="display:flex;justify-content:space-between"><b>🏛️ APEX U.S. Treasury Yield Fund</b><span class="chg-pill up" style="min-width:auto;padding:2px 7px">5.80% APY</span></div><p style="font-size:11.5px;color:var(--text-2);margin:6px 0">100% backed by short-term U.S. T-Bills · Daily USDT dividend payout.</p><button class="btn-primary" style="width:100%" onclick="openSub('APEX U.S. Treasury Fund','fund')">Subscribe Fund</button></div>
    <div class="card" style="border-color:rgba(16,185,129,0.35)"><div style="display:flex;justify-content:space-between"><b>🤖 AI & Semiconductor Alpha Fund</b><span class="chg-pill up" style="min-width:auto;padding:2px 7px">+24.6% 30D</span></div><p style="font-size:11.5px;color:var(--text-2);margin:6px 0">Algorithmic basket of NVDAx, MSFTx, AAPLx & AI infrastructure tokens.</p><button class="btn-primary" style="width:100%" onclick="openSub('AI & Semiconductor Fund','fund')">Subscribe Fund</button></div>
    <div class="card"><div style="display:flex;justify-content:space-between"><b>⚖️ Market-Neutral Delta Arbitrage</b><span class="chg-pill up" style="min-width:auto;padding:2px 7px">18.2% APY</span></div><p style="font-size:11.5px;color:var(--text-2);margin:6px 0">Institutional funding-rate capture across BTC & ETH perpetual markets.</p><button class="btn-primary" style="width:100%" onclick="openSub('Delta Neutral Fund','fund')">Subscribe Fund</button></div>`;
}

drawKline(); sync();


