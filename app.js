const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_tnoutlKGxPdnjH4RDZICJA_ayKHZqFs';
const ADMIN_EMAILS = ['admin@apexdigital.us', 'apexcryptoio@gmail.com'];

document.documentElement.setAttribute('translate', 'no');
document.documentElement.classList.add('notranslate');

const VIP_TIERS = [
  { lv: 'VIP 0', min: 0, maker: 0.0005, taker: 0.0008, conv: 0.0010, xfer: 0, limit: '$100,000' },
  { lv: 'VIP 1', min: 10000, maker: 0.0004, taker: 0.00065, conv: 0.0008, xfer: 0, limit: '$250,000' },
  { lv: 'VIP 2', min: 50000, maker: 0.00032, taker: 0.00055, conv: 0.0006, xfer: 0, limit: '$500,000' },
  { lv: 'VIP 3', min: 200000, maker: 0.00025, taker: 0.00045, conv: 0.0005, xfer: 0, limit: '$1,000,000' },
  { lv: 'VIP 4', min: 1000000, maker: 0.00020, taker: 0.00038, conv: 0.0004, xfer: 0, limit: '$2,000,000' },
  { lv: 'VIP 5', min: 5000000, maker: 0.00015, taker: 0.00032, conv: 0.0003, xfer: 0, limit: '$5,000,000' },
  { lv: 'VIP 6', min: 15000000, maker: 0.00010, taker: 0.00026, conv: 0.0002, xfer: 0, limit: '$10,000,000' },
  { lv: 'VIP 7', min: 50000000, maker: 0.00006, taker: 0.00022, conv: 0.00015, xfer: 0, limit: '$20,000,000' },
  { lv: 'VIP 8', min: 150000000, maker: 0.00002, taker: 0.00018, conv: 0.0001, xfer: 0, limit: '$50,000,000' },
  { lv: 'VIP 9', min: 500000000, maker: -0.00002, taker: 0.00015, conv: 0.00005, xfer: 0, limit: '$100,000,000' },
  { lv: 'VIP 10', min: 1000000000, maker: -0.00005, taker: 0.00012, conv: 0.0000, xfer: 0, limit: 'Unlimited' }
];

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
const RWA_24H = { NVDAx:138.50, AAPLx:228.40, TSLAx:345.20, MSFTx:422.80, AMZNx:205.60, GOOGLx:172.90, METAx:578.30, QQQx:502.10, SPYx:594.80, PAXG:2660.00, USTB:1.0042 };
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
  { s:'NVDAx', id:'', pr:138.50, chg:2.45, bg:'#10b981', cat:'RWA', fav:1, dec:2, vol:'310.2M' },
  { s:'AAPLx', id:'', pr:228.40, chg:1.18, bg:'#334155', cat:'RWA', fav:1, dec:2, vol:'265.8M' },
  { s:'TSLAx', id:'', pr:345.20, chg:4.12, bg:'#e11d48', cat:'RWA', fav:1, dec:2, vol:'480.5M' },
  { s:'MSFTx', id:'', pr:422.80, chg:0.92, bg:'#0284c7', cat:'RWA', fav:0, dec:2, vol:'190.4M' },
  { s:'AMZNx', id:'', pr:205.60, chg:1.64, bg:'#d97706', cat:'RWA', fav:0, dec:2, vol:'175.1M' },
  { s:'GOOGLx', id:'', pr:172.90, chg:1.25, bg:'#2563eb', cat:'RWA', fav:0, dec:2, vol:'160.8M' },
  { s:'METAx', id:'', pr:578.30, chg:2.05, bg:'#1d4ed8', cat:'RWA', fav:0, dec:2, vol:'148.9M' },
  { s:'QQQx', id:'', pr:502.10, chg:1.42, bg:'#4f46e5', cat:'RWA', fav:0, dec:2, vol:'205.6M' },
  { s:'SPYx', id:'', pr:594.80, chg:0.84, bg:'#0f766e', cat:'RWA', fav:0, dec:2, vol:'240.3M' },
  { s:'PAXG', id:'pax-gold', pr:2660.00, chg:0.58, bg:'#eab308', cat:'RWA', fav:1, dec:2, vol:'115.2M' },
  { s:'USTB', id:'', pr:1.0042, chg:0.02, bg:'#059669', cat:'RWA', fav:0, dec:4, vol:'92.4M' }
];
const EXTRA_SYMS = ['ARB','OP','APT','NEAR','UNI','AAVE','RENDER','FET','INJ','TIA','SEI','WIF','SHIB','LTC','BCH','ATOM','FIL','ICP','HBAR','VET','ALGO','STX','IMX','MKR','GRT','SAND','MANA','GALA','CRV','LDO','PENDLE','ONDO','ENA','JUP','PYTH','WLD','STRK','ZK','EIGEN','BONK','FLOKI','JASMY','RUNE','FTM','EGLD','FLOW','THETA','AXS','CHZ','ENS','DYDX','GMX','SNX','COMP','1INCH','ZRO','BLAST','ORDI','SATS','KAS','TAO','AR','AKT','MINA','KAVA','ZIL','QTUM','ONT','ICX','WAVES','ZEC','DASH','XMR','EOS','NEO'];
const COINS = [...BASE_COINS];
EXTRA_SYMS.forEach((sym, idx) => { COINS.push({ s:sym, id:'', pr:+(2.5+(idx*1.73)%85).toFixed(4), chg:+(((idx*3)%9)-3.2).toFixed(2), bg:['#2563eb','#7c3aed','#0891b2','#059669','#d97706','#dc2626'][idx%6], cat:idx%3===0?'FUT':'SPOT', fav:0, dec:4, vol:'45.2M' }); });

const NET_MAP = {
  USDT: [{net:'TRC20 (Tron)',addr:'TX9k8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE',fee:'1.00 USDT'},{net:'ERC20 (Ethereum)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'4.50 USDT'},{net:'BEP20 (BNB Chain)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.30 USDT'},{net:'Solana (SPL)',addr:'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',fee:'0.50 USDT'},{net:'TON Network',addr:'UQBx8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE99',fee:'0.20 USDT'}],
  USDC: [{net:'ERC20 (Ethereum)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'4.50 USDC'},{net:'Solana (SPL)',addr:'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',fee:'0.50 USDC'}],
  BTC: [{net:'Bitcoin (Native SegWit)',addr:'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',fee:'0.00015 BTC'}],
  ETH: [{net:'Ethereum (ERC20)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.0012 ETH'}],
  SOL: [{net:'Solana Mainnet',addr:'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin',fee:'0.008 SOL'}],
  TON: [{net:'TON Mainnet',addr:'UQBx8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE99',fee:'0.05 TON'}],
  BNB: [{net:'BEP20 (BSC)',addr:'0x71C7656EC7ab88b098defB751B7401B5f6d8976F',fee:'0.0005 BNB'}],
  XRP: [{net:'Ripple (Tag: 884729)',addr:'rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh',fee:'0.25 XRP'}],
  TRX: [{net:'TRON (TRC20)',addr:'TX9k8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE',fee:'1.00 TRX'}]
};
const W3_NETS = { 'Ethereum (ERC20)':'0x94A87E3B71C7656EC7AB88B098DEFB751B', 'TRON (TRC20)':'TX9k8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE', 'Solana (SPL)':'9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin', 'BNB Chain (BEP20)':'0x94A87E3B71C7656EC7AB88B098DEFB751B', 'TON Mainnet':'UQBx8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE99' };

let ST = JSON.parse(localStorage.getItem('APEX_FINAL_V1') || 'null') || {
  logged: false, email: 'alex.trader@apexdigital.us', name: 'Alex Trader', avatar: '',
  kyc: 'Unverified', twofa: false, usdt: 10000, earn: 0, bots: 0, dca: 0,
  ords: [], histOrds: [], futPos: [], holdings: {}, pendingTx: [], botList: [], botLogs: [], alerts: [], subs: [],
  addrBook: [{ label: 'Hardware Ledger (TRC20)', addr: 'TX9k8mP2vL7nQ4wR9sB3xJ6yH5cD8fG2aE' }],
  tx: [{ t: 'Deposit · USDT (TRC20)', a: '+10,000.00 USDT', tm: '2026-12-03 00:00' }],
  w3: { net: 'Ethereum (ERC20)', bal: { USDT: 1250, BTC: 0.015, ETH: 0.45, SOL: 4.2, TON: 18.5 }, stakedEth: 0, seed: 'velocity quantum harbor liberty pioneer crystal matrix horizon emerald falcon anchor summit', reveal: false, logs: [{ hash: '0x94a8...e31f', act: 'Wallet Initialized', val: '+1,250.00 USDT' }], approvals: [{ app: 'Uniswap V3 Router', risk: 'Low', active: true }, { app: '1inch Aggregation v5', risk: 'Low', active: true }] }
};
let cur = COINS[0], cat = 'SPOT', srt = 'ALL', side = 'buy', hideBal = false, curTF = 1, showBoll = false, lastCandles = [], NAV_STACK = [], inBackNav = false, curLev = 20, w3Page = 'assets';

function getVIP() {
  const vol = ST.histOrds.reduce((s, o) => s + o.pr * o.a, 0);
  let idx = 0;
  for (let i = VIP_TIERS.length - 1; i >= 0; i--) { if (vol >= VIP_TIERS[i].min) { idx = i; break; } }
  const curT = VIP_TIERS[idx], nextT = VIP_TIERS[Math.min(VIP_TIERS.length - 1, idx + 1)];
  return { ...curT, vol, nextMin: nextT.min, nextLv: nextT.lv };
}

const DICT_CN = {
  'User Center':'用户中心','Edit Profile':'编辑资料','KYC Identity & Passport':'KYC 身份与护照认证','Security Center & 2FA':'安全中心与谷歌 2FA','Admin Audit Console':'管理员充提审核后台','Automated Quant Bots':'AI 量化交易机器人','Order Execution Detail':'订单成交详情','APEX Web3 Wallet':'APEX Web3 独立钱包','VIP 0 - VIP 10 Fee Schedule':'VIP 0 ~ VIP 10 全阶梯费率表','Proof of Reserves Audit':'100% 默克尔树储备金证明','Zero-Fee Internal Transfer':'账户间零手续费划转','Open Orders':'未完成订单','Order History':'订单历史记录','Filled':'已成交','Limit':'限价委托','Sign Out':'退出登录','Spot & RWA Token Holdings':'现货与美股代币持仓'
};
function trText(html) {
  const lang = document.getElementById('langSel').value;
  if (lang !== 'zh-CN' && lang !== 'zh-TW') return html;
  let out = html; Object.keys(DICT_CN).forEach(en => { out = out.split(en).join(DICT_CN[en]); }); return out;
}
function t(k) { const d = I18N[document.getElementById('langSel').value] || I18N.en; return d[k] || I18N.en[k] || k; }
function save() {
  localStorage.setItem('APEX_FINAL_V1', JSON.stringify(ST));
  if (SUPABASE_KEY && SUPABASE_KEY.startsWith('sb_publishable')) {
    fetch(`${SUPABASE_URL}/rest/v1/users_profile`, { method: 'POST', headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' }, body: JSON.stringify({ email: ST.email, nickname: ST.name, usdt: ST.usdt, btc: ST.holdings.BTC || 0, earn: ST.earn + ST.dca, bots: ST.bots, updated_at: new Date().toISOString() }) }).catch(()=>{});
  }
}
function setLang(l) { document.getElementById('langSel').value = l; document.getElementById('authLangSel').value = l; document.querySelectorAll('[data-k]').forEach(el => { el.innerText = t(el.dataset.k); }); updBtn(); showOrd('open'); sync(); }
function switchAuthTab(tb) { ['login','reg','reset'].forEach(k => { document.getElementById('atab-'+k).classList.toggle('on', k===tb); document.getElementById('auth-form-'+k).style.display = k===tb?'block':'none'; }); }
function sendCode(id) { document.getElementById(id).value = '849201'; msg('Verification Code Sent: 849201'); }
function doLogin() { const e = document.getElementById('l-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; save(); document.getElementById('auth-gate').classList.add('hide'); msg('Welcome to APEX DIGITAL'); }
function doRegister() { const e = document.getElementById('r-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; ST.name = e.split('@')[0]; save(); document.getElementById('auth-gate').classList.add('hide'); sync(); msg('Account Created'); }
function doResetPw() { msg('Password Reset Successful'); switchAuthTab('login'); }
function pushNav() { if (inBackNav) return; const drw = document.getElementById('drw'); if (drw && drw.classList.contains('on')) { const title = document.getElementById('dtitle').innerText, html = document.getElementById('dbody').innerHTML; if (title && html && (!NAV_STACK.length || NAV_STACK[NAV_STACK.length - 1].title !== title)) NAV_STACK.push({ title, html }); } }
function openDrawer(title, html) { pushNav(); document.getElementById('dtitle').innerText = trText(title); document.getElementById('dbody').innerHTML = trText(html); document.getElementById('drw').classList.add('on'); }
function closeSub() { if (NAV_STACK.length > 0) { const prev = NAV_STACK.pop(); inBackNav = true; document.getElementById('dtitle').innerText = prev.title; document.getElementById('dbody').innerHTML = prev.html; inBackNav = false; sync(); } else { document.getElementById('drw').classList.remove('on'); } }
function exitAllDrawers() { NAV_STACK = []; document.getElementById('drw').classList.remove('on'); }
function goMain(v) { exitAllDrawers(); document.querySelectorAll('.view, .nbtn').forEach(el => el.classList.remove('on')); document.getElementById('v-'+v).classList.add('on'); document.getElementById('n-'+v)?.classList.add('on'); }
function goPanel(v, p, btn) { const el = document.getElementById('v-'+v); el.querySelectorAll('.stab, .panel').forEach(e => e.classList.remove('on')); btn.classList.add('on'); document.getElementById(v+'-'+p).classList.add('on'); }
function openModeSheet() { document.getElementById('mode-sheet').classList.add('on'); }
function closeModeSheet() { document.getElementById('mode-sheet').classList.remove('on'); }
function switchMode(m) { closeModeSheet(); if (m === 'web3') launchStandaloneWeb3(); else exitStandaloneWeb3(); }
function makeQR(txt) {
  let cells = '';
  for (let r = 0; r < 11; r++) for (let c = 0; c < 11; c++) {
    const corner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
    if (corner || ((txt.charCodeAt((r * 11 + c) % txt.length) + r * 7 + c * 13) % 2 === 0)) {
      cells += `<rect x="${12 + c * 10}" y="${12 + r * 10}" width="8.5" height="8.5" rx="1.5" fill="#0f172a"/>`;
    }
  }
  return `<svg width="134" height="134" viewBox="0 0 134 134" style="background:#fff;border-radius:12px;padding:4px">${cells}</svg>`;
}

function launchStandaloneWeb3() {
  let app = document.getElementById('w3-standalone-app');
  if (!app) {
    app = document.createElement('div');
    app.id = 'w3-standalone-app';
    app.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#040d0a;color:#fff;display:flex;flex-direction:column;font-family:inherit';
    document.body.appendChild(app);
  }
  app.style.display = 'flex';
  renderW3Standalone();
}

function exitStandaloneWeb3() {
  const app = document.getElementById('w3-standalone-app');
  if (app) app.style.display = 'none';
}

function renderW3Standalone(subView) {
  const app = document.getElementById('w3-standalone-app');
  if (!app) return;
  const addr = W3_NETS[ST.w3.net] || W3_NETS['Ethereum (ERC20)'];
  const p = sym => (COINS.find(c => c.s === sym) || { pr: 0 }).pr;
  const totUsd = (ST.w3.bal.USDT||0) + (ST.w3.bal.BTC||0)*p('BTC') + ((ST.w3.bal.ETH||0)+(ST.w3.stakedEth||0))*p('ETH') + (ST.w3.bal.SOL||0)*p('SOL') + (ST.w3.bal.TON||0)*p('TON');
  const h = () => '0x' + Math.random().toString(16).slice(2,6) + '...' + Math.random().toString(16).slice(2,6);
  const backW3 = `<button class="card" style="width:100%;padding:11px;text-align:center;font-weight:700;cursor:pointer" onclick="renderW3Standalone()">‹ Back to Wallet</button>`;

  let mainHtml = '';
  if (subView === 'recv') {
    mainHtml = `<div class="card" style="text-align:center;background:#081813;border-color:rgba(16,185,129,0.3)">
      <div style="font-size:12px;color:#10b981;font-weight:700;margin-bottom:10px">● ${ST.w3.net}</div>
      <div style="display:flex;justify-content:center;margin:8px 0">${makeQR(addr)}</div>
      <div style="word-break:break-all;background:rgba(255,255,255,0.05);padding:10px;border-radius:10px;margin:10px 0;font-size:12px;font-weight:700;color:#38bdf8">${addr}</div>
      <button class="btn-primary" style="width:100%;background:#10b981;color:#03150e" onclick="copyTxt('${addr}')">Copy Wallet Address</button>
    </div>${backW3}`;
  } else if (subView === 'send') {
    mainHtml = `<div class="card" style="background:#081813;border-color:rgba(16,185,129,0.3)">
      <div class="ibox"><div class="ibox-lbl"><span>Token</span></div><select id="w3-sc"><option value="USDT">USDT (${ST.w3.bal.USDT.toFixed(2)})</option><option value="ETH">ETH (${ST.w3.bal.ETH.toFixed(4)})</option><option value="SOL">SOL (${ST.w3.bal.SOL.toFixed(4)})</option></select></div>
      <div class="ibox"><div class="ibox-lbl"><span>Recipient Address (${ST.w3.net})</span></div><input id="w3-to" placeholder="Paste destination wallet address"/></div>
      <div class="ibox"><div class="ibox-lbl"><span>Amount</span><span>Est. Gas: ~$0.38</span></div><input type="number" id="w3-snd" placeholder="0.00"/></div>
      <div id="w3-res"></div>
      <button class="btn-primary" style="width:100%;background:#10b981;color:#03150e" onclick="let to=document.getElementById('w3-to').value.trim(),tk=document.getElementById('w3-sc').value,v=+document.getElementById('w3-snd').value;if(to.length<12)return msg('Enter valid address');if(!v||v<=0||v>ST.w3.bal[tk])return msg('Insufficient balance');ST.w3.bal[tk]-=v;let tx='${h()}';ST.w3.logs.unshift({hash:tx,act:'Send '+tk+' → '+to.slice(0,6)+'...',val:'-'+v+' '+tk});save();document.getElementById('w3-res').innerHTML='<div class=card style=border-color:#10b981;margin-bottom:8px><b class=up-txt>Broadcasted to Mainnet</b><div style=font-size:11px>TxHash: '+tx+'</div></div>';msg('Sent On-Chain')">Sign & Broadcast</button>
    </div>${backW3}`;
  } else if (subView === 'seed') {
    ST.w3.reveal = false;
    mainHtml = `<div class="card" style="background:#081813;border-color:rgba(16,185,129,0.3)">
      <div style="font-size:11.5px;color:#fbbf24;margin-bottom:8px">Never share your 12-word recovery phrase with anyone.</div>
      <div class="ibox"><div class="ibox-lbl"><span>12-Word BIP-39 Phrase</span><span style="color:#10b981;cursor:pointer" onclick="ST.w3.reveal=!ST.w3.reveal;document.getElementById('w3-sd').innerText=ST.w3.reveal?ST.w3.seed:'•••• •••• •••• •••• •••• •••• •••• •••• •••• •••• •••• ••••'">Reveal / Hide</span></div>
      <div id="w3-sd" style="font-size:13px;font-weight:700;line-height:1.6;margin-top:4px">•••• •••• •••• •••• •••• •••• •••• •••• •••• •••• •••• ••••</div></div>
      <button class="btn-primary" style="width:100%;background:#10b981;color:#03150e" onclick="copyTxt(ST.w3.seed)">Copy 12-Word Phrase</button>
    </div>${backW3}`;
  } else if (w3Page === 'swap') {
    mainHtml = `<div class="card" style="background:#081813;border-color:rgba(16,185,129,0.3)"><b>Web3 Multi-Chain DEX Aggregator</b>
      <div class="ibox" style="margin-top:10px"><div class="ibox-lbl"><span>Pay USDT (${ST.w3.bal.USDT.toFixed(2)})</span></div><input type="number" id="w3-sa" value="200"/></div>
      <div class="ibox"><div class="ibox-lbl"><span>Receive Token</span><span>0.5% Slippage</span></div><select id="w3-st"><option value="ETH">ETH (Ethereum)</option><option value="SOL">SOL (Solana)</option><option value="BTC">BTC (Wrapped BTC)</option></select></div>
      <div id="w3-swres"></div>
      <button class="btn-primary" style="width:100%;background:#10b981;color:#03150e" onclick="let v=+document.getElementById('w3-sa').value,tk=document.getElementById('w3-st').value,pr=(COINS.find(c=>c.s===tk)||{pr:0}).pr;if(v>0&&v<=ST.w3.bal.USDT&&pr>0){let out=v/pr;ST.w3.bal.USDT-=v;ST.w3.bal[tk]+=out;ST.w3.logs.unshift({hash:'${h()}',act:'DEX Swap USDT→'+tk,val:'+'+out.toFixed(4)+' '+tk});save();document.getElementById('w3-swres').innerHTML='<div class=card style=border-color:#10b981;margin-bottom:8px><b class=up-txt>Swapped '+v+' USDT → '+out.toFixed(4)+' '+tk+'</b></div>';msg('Swap Executed')}else msg('Invalid Amount')">Confirm On-Chain Swap</button></div>`;
  } else if (w3Page === 'dapps') {
    const appList = ST.w3.approvals.map((ap, i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.08)"><div><b style="font-size:12px">${ap.app}</b><div style="font-size:10.5px;color:#10b981">Risk: ${ap.risk} · ${ap.active?'Approved':'Revoked'}</div></div>${ap.active?`<button class="back-btn" style="color:#f43f5e" onclick="ST.w3.approvals[${i}].active=false;save();renderW3Standalone();msg('Contract Approval Revoked')">Revoke</button>`:'<span style="font-size:11px;color:#64748b">Safe</span>'}</div>`).join('');
    mainHtml = `<div class="card" style="background:#081813;border-color:rgba(16,185,129,0.3)"><b>Lido Liquid Staking (4.20% APY)</b><div style="font-size:11.5px;color:#10b981;margin:5px 0">Staked: ${ST.w3.stakedEth.toFixed(4)} ETH</div>
      <div class="ibox"><input type="number" id="w3-stk" value="0.1"/></div>
      <button class="btn-primary" style="width:100%;background:#10b981;color:#03150e" onclick="let v=+document.getElementById('w3-stk').value;if(v>0&&v<=ST.w3.bal.ETH){ST.w3.bal.ETH-=v;ST.w3.stakedEth+=v;ST.w3.logs.unshift({hash:'${h()}',act:'Lido Stake ETH',val:v+' ETH'});save();renderW3Standalone();msg('Staked on Lido')}else msg('Insufficient ETH')">Stake ETH</button></div>
      <div class="card" style="background:#081813"><b>On-Chain NFT Gallery</b><div style="font-size:11.5px;color:#38bdf8;margin-top:5px">APEX Genesis Institutional Pass #0842 (ERC-721 · Floor: 1.45 ETH)</div></div>
      <div class="card" style="background:#081813"><b>Token Approval Security Scanner</b>${appList}</div>`;
  } else if (w3Page === 'logs') {
    mainHtml = `<div class="card" style="background:#081813;border-color:rgba(16,185,129,0.3)"><b>On-Chain Block Explorer Logs</b>${ST.w3.logs.map(g=>`<div style="display:flex;justify-content:space-between;font-size:11.5px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.08)"><div><b style="color:#38bdf8">${g.hash}</b> · ${g.act}</div><b>${g.val}</b></div>`).join('')}</div>`;
  } else {
    const tokens = ['USDT','BTC','ETH','SOL','TON'].map(sym => {
      const c = COINS.find(x => x.s === sym) || { pr: 1, chg: 0, bg: '#10b981', dec: 2 }, qty = ST.w3.bal[sym] || 0;
      return `<div class="mkt-row notranslate" translate="no"><div style="display:flex;align-items:center;gap:9px">${coinIconSVG(sym,c.bg)}<div><b>${sym}</b><div style="font-size:11px;color:var(--text-3)">${qty.toFixed(sym==='USDT'?2:4)} ${sym}</div></div></div><div style="text-align:right"><b>$${(qty*c.pr).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</b><div style="font-size:10.5px;color:var(--text-3)">$${c.pr.toFixed(c.dec)}</div></div><div style="text-align:right"><span class="chg-pill ${c.chg>=0?'up':'dn'}">${c.chg>=0?'+':''}${c.chg.toFixed(2)}%</span></div></div>`;
    }).join('');
    mainHtml = `<div class="card" style="background:linear-gradient(135deg,#062c24,#081526);border-color:rgba(16,185,129,0.45)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <select onchange="ST.w3.net=this.value;save();renderW3Standalone()" style="background:rgba(16,185,129,0.18);color:#10b981;border:1px solid rgba(16,185,129,0.4);border-radius:8px;padding:4px 8px;font-size:11.5px;font-weight:700;outline:none">${Object.keys(W3_NETS).map(n=>`<option value="${n}" ${ST.w3.net===n?'selected':''}>● ${n}</option>`).join('')}</select>
        ${addr.slice(0,6)}...${addr.slice(-4)} · Copy

Self-Custody On-Chain Net Worth
$${totUsd.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}

Send
Receive
Swap
Backup

On-Chain Assets${tokens}`;
}
app.innerHTML =  <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid rgba(16,185,129,0.25);background:#05130f"> <div style="display:flex;align-items:center;gap:8px"><span style="width:10px;height:10px;border-radius:50%;background:#10b981;display:inline-block"></span><b style="font-size:14.5px">APEX Web3 Wallet</b></div> <button class="back-btn" style="background:rgba(56,189,248,0.16);color:#38bdf8;border-color:rgba(56,189,248,0.4)" onclick="exitStandaloneWeb3()">⇄ Exchange</button> </div> <div style="flex:1;overflow-y:auto;padding:12px">${mainHtml}</div> <div style="display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(16,185,129,0.25);background:#05130f;padding:8px 0"> <button style="background:none;border:none;color:${w3Page==='assets'?'#10b981':'#64748b'};font-weight:700;font-size:11.5px;cursor:pointer" onclick="w3Page='assets';renderW3Standalone()">Wallet</button> <button style="background:none;border:none;color:${w3Page==='swap'?'#10b981':'#64748b'};font-weight:700;font-size:11.5px;cursor:pointer" onclick="w3Page='swap';renderW3Standalone()">DEX Swap</button> <button style="background:none;border:none;color:${w3Page==='dapps'?'#10b981':'#64748b'};font-weight:700;font-size:11.5px;cursor:pointer" onclick="w3Page='dapps';renderW3Standalone()">DApps</button> <button style="background:none;border:none;color:${w3Page==='logs'?'#10b981':'#64748b'};font-weight:700;font-size:11.5px;cursor:pointer" onclick="w3Page='logs';renderW3Standalone()">Activity</button> </div>;
}
function openVIPCenter() {
  const v = getVIP();
  const rows = VIP_TIERS.map(t => `<div style="display:flex;justify-content:space-between;font-size:11px;padding:6px 0;border-bottom:1px solid var(--border);${t.lv===v.lv?'color:#fbbf24;font-weight:800':''}">
    <span>${t.lv} ($${t.min.toLocaleString()}+)</span>
    <span>M:${(t.maker*100).toFixed(3)}% / T:${(t.taker*100).toFixed(3)}%</span>
    <span>Conv:${(t.conv*100).toFixed(2)}%</span>
  </div>`).join('');
  openDrawer('VIP 0 - VIP 10 Fee Schedule', `
    <div class="card" style="background:linear-gradient(135deg,#1e293b,#0f172a);border-color:rgba(245,158,11,0.45)">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:18px;color:#fbbf24">${v.lv} Institutional</b>
        <span style="font-size:11px;color:var(--green)">24h Limit: ${v.limit}</span>
      </div>
      <div style="font-size:11.5px;color:var(--text-2);margin:6px 0">30D Volume: <b>$${v.vol.toLocaleString('en-US',{maximumFractionDigits:0})}</b> · Internal Transfer: <b class="up-txt">0.00% (Free)</b></div>
      <div style="font-size:11px;color:var(--accent)">Maker: ${(v.maker*100).toFixed(3)}% · Taker: ${(v.taker*100).toFixed(3)}% · Convert Fee: ${(v.conv*100).toFixed(2)}%</div>
    </div>
    <div class="card"><div style="font-size:12px;font-weight:700;margin-bottom:6px">Full VIP 0 ~ VIP 10 Tier Matrix</div>${rows}</div>`);
}

function openOrderDetail(id, isHist) {
  const o = (isHist ? ST.histOrds : ST.ords).find(x => x.id === id);
  if (!o) return;
  const v = getVIP(), total = (o.pr * o.a).toFixed(2), fee = (o.fee !== undefined ? o.fee : o.pr * o.a * v.taker).toFixed(4);
  const cancelBtn = !isHist ? `<button class="card" style="width:100%;padding:12px;color:var(--red);font-weight:700;text-align:center;cursor:pointer" onclick="if('${o.s}'==='BUY'){ST.usdt+=${o.pr*o.a};}ST.ords=ST.ords.filter(x=>x.id!==${o.id});save();sync();showOrd('open');closeSub();msg('Order Cancelled')">Cancel Order</button>` : '';
  openDrawer('Order Execution Detail', `<div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <b style="font-size:16px">${o.s} ${o.p}</b>
      <span class="chg-pill ${isHist?'up':'dn'}" style="min-width:auto;padding:3px 8px">${isHist?'Filled':'Limit'}</span>
    </div>
    <div style="font-size:12px;line-height:2.1;color:var(--text-2)">
      <div style="display:flex;justify-content:space-between"><span>Order ID</span><b style="color:#fff">ORD-${o.id}</b></div>
      <div style="display:flex;justify-content:space-between"><span>Execution Price</span><b style="color:#fff">$${o.pr} USDT</b></div>
      <div style="display:flex;justify-content:space-between"><span>Quantity</span><b style="color:#fff">${o.a} ${o.p.split('/')[0]}</b></div>
      <div style="display:flex;justify-content:space-between"><span>Total Value</span><b style="color:#fff">$${total} USDT</b></div>
      <div style="display:flex;justify-content:space-between"><span>Fee (${v.lv})</span><b style="color:var(--green)">${fee} USDT</b></div>
      <div style="display:flex;justify-content:space-between"><span>Timestamp</span><b style="color:#fff">${o.tm || 'Live'}</b></div>
    </div></div>${cancelBtn}`);
}

function openUserCenter() {
  NAV_STACK = [];
  const v = getVIP(), av = ST.avatar ? `<img src="${ST.avatar}" style="width:100%;height:100%;object-fit:cover"/>` : ST.name[0].toUpperCase();
  const kycB = ST.kyc === 'Verified' ? '<span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">KYC Verified</span>' : '<span class="chg-pill dn" style="min-width:auto;padding:2px 6px;font-size:10px">Unverified</span>';
  const adminCard = ADMIN_EMAILS.includes((ST.email || '').toLowerCase()) ? `<div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;border-color:rgba(245,158,11,0.35)" onclick="openSub('Admin Audit Console','admin')"><span style="color:#fbbf24;font-weight:700">Admin Audit Console (${ST.pendingTx.length})</span><span style="color:#fbbf24">›</span></div>` : '';
  openDrawer('User Center', `
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer" onclick="openSub('Edit Profile','editprof')">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="width:48px;height:48px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#2563eb,#0284c7);display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800">${av}</div>
        <div><b style="font-size:15.5px">${ST.name}</b> <span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px" onclick="event.stopPropagation();openVIPCenter()">${v.lv} ›</span><div style="font-size:11.5px;color:var(--text-3);margin-top:2px">UID: 88472931 · ${ST.email}</div></div>
      </div><span style="color:var(--accent);font-size:12px;font-weight:700">Edit ›</span>
    </div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between;align-items:center" onclick="openVIPCenter()"><span>VIP 0 - VIP 10 Fee Schedule</span><span style="color:#fbbf24;font-weight:700">${v.lv} ›</span></div>
    <span>KYC Identity & Passport</span><span>${kycB} ›</span></div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between;align-items:center" onclick="openSub('Security Center & 2FA','sec')"><span>Security Center & 2FA</span><span style="color:${ST.twofa?'var(--green)':'var(--amber)'};font-size:12px;font-weight:700">${ST.twofa?'Enabled':'Setup'} ›</span></div>
    ${adminCard}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Launchpad IEO','launch')"><b>IEO</b><div style="font-size:10.5px;margin-top:4px">Launchpad</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Copy Trading','copy')"><b>PRO</b><div style="font-size:10.5px;margin-top:4px">Copy Trade</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Simple Earn 8.8%','earn')"><b>APY</b><div style="font-size:10.5px;margin-top:4px">Earn 8.8%</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Automated Quant Bots','bots')"><b>BOT</b><div style="font-size:10.5px;margin-top:4px">${t('bots')}</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Zero-Fee Internal Transfer','xfer')"><b>XFER</b><div style="font-size:10.5px;margin-top:4px">Transfer</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Auto-Invest DCA','dca')"><b>DCA</b><div style="font-size:10.5px;margin-top:4px">Auto-Invest</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Proof of Reserves Audit','por')"><b>PoR</b><div style="font-size:10.5px;margin-top:4px">100% Audit</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Rewards & Box','box')"><b>VIP</b><div style="font-size:10.5px;margin-top:4px">Rewards</div></div>
    </div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between" onclick="openSub('About APEX DIGITAL','about')"><span>About APEX DIGITAL (New York, USA)</span><span>›</span></div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between" onclick="openSub('Terms & Privacy Policy','terms')"><span>Terms of Service & Privacy Policy</span><span>›</span></div>
    <button class="card" style="width:100%;padding:11px;color:var(--text-3);font-size:11.5px;text-align:center;cursor:pointer;margin-bottom:8px" onclick="localStorage.removeItem('APEX_FINAL_V1');location.reload()">Reset Demo Account Data</button>
    <button class="card" style="width:100%;padding:13px;color:var(--red);font-weight:700;text-align:center;cursor:pointer" onclick="ST.logged=false;save();exitAllDrawers();document.getElementById('auth-gate').classList.remove('hide')">Sign Out</button>`);
}

function openSub(title, type) {
  let html = ''; const v = getVIP();
  if (type === 'editprof') html = `<div class="card"><input type="file" id="hid-file" accept="image/*" style="display:none" onchange="upAvatar(this)"/><button class="card" style="width:100%;padding:11px;text-align:center;border:1px dashed var(--accent);color:var(--accent);font-weight:700;cursor:pointer;margin-bottom:14px" onclick="document.getElementById('hid-file').click()">${t('pick_img')}</button><div class="ibox"><div class="ibox-lbl"><span>Display Nickname</span></div><input id="edit-nick" value="${ST.name}"/></div><button class="btn-primary" style="width:100%" onclick="ST.name=document.getElementById('edit-nick').value||ST.name;save();sync();msg('Profile Updated')">${t('save_btn')}</button></div>`;
else if (type === 'kyc') html = <div class="card"><div style="font-size:12px;color:var(--text-2);margin-bottom:10px">Status: <b>${ST.kyc}</b> · FinCEN AML Compliance</div><div class="ibox"><div class="ibox-lbl"><span>Legal Full Name</span></div><input value="${ST.name}"/></div><div class="ibox"><div class="ibox-lbl"><span>Passport / ID Number</span></div><input id="kyc-id" placeholder="Enter ID Number"/></div><input type="file" id="kyc-doc" accept="image/*" style="display:none" onchange="msg('Document Uploaded')"/><button class="card" style="width:100%;padding:11px;text-align:center;border:1px dashed var(--accent);color:var(--accent);font-weight:700;cursor:pointer;margin-bottom:12px" onclick="document.getElementById('kyc-doc').click()">Upload Passport / ID Photo</button><button class="btn-primary" style="width:100%" onclick="if(!document.getElementById('kyc-id').value)return msg('Enter ID Number');ST.kyc='Verified';save();msg('KYC Verified')">Submit & Verify KYC</button></div>;
else if (type === 'sec') html = <div class="card"><div style="font-size:12px;color:var(--text-2)">Google Authenticator Key</div><div style="font-size:16px;font-weight:800;color:var(--accent);margin:8px 0">APEX-2FA-9948-XK29</div><div class="ibox"><div class="ibox-lbl"><span>6-Digit Code</span></div><input id="fa-code" placeholder="Enter 6-digit code"/></div><button class="btn-primary" style="width:100%" onclick="if(document.getElementById('fa-code').value.length<6)return msg('Enter 6 digits');ST.twofa=true;save();msg('2FA Enabled')">Bind Google 2FA</button></div>;
else if (type === 'xfer') html = <div class="card"><div style="font-size:12px;color:var(--green);margin-bottom:8px">Transfer Fee (${v.lv}): 0.00% (Zero Fee)</div><div class="ibox"><div class="ibox-lbl"><span>Direction</span></div><select id="xf-dir"><option value="toW3">Exchange Spot → Web3 Wallet</option><option value="toEx">Web3 Wallet → Exchange Spot</option></select></div><div class="ibox"><div class="ibox-lbl"><span>Amount USDT (Spot: ${ST.usdt.toFixed(2)} / Web3: ${ST.w3.bal.USDT.toFixed(2)})</span></div><input type="number" id="xf-v" value="500"/></div><div id="xf-res"></div><button class="btn-primary" style="width:100%" onclick="let d=document.getElementById('xf-dir').value,amt=+document.getElementById('xf-v').value;if(d==='toW3'&&amt>0&&amt<=ST.usdt){ST.usdt-=amt;ST.w3.bal.USDT+=amt;ST.tx.unshift({t:'Transfer Spot→Web3 (0% Fee)',a:'-'+amt+' USDT',tm:new Date().toLocaleTimeString()});save();sync();document.getElementById('xf-res').innerHTML='<div class=card style=border-color:var(--green);margin-bottom:8px><b class=up-txt>Transferred '+amt+' USDT to Web3 Wallet</b></div>';msg('Transfer Complete')}else if(d==='toEx'&&amt>0&&amt<=ST.w3.bal.USDT){ST.w3.bal.USDT-=amt;ST.usdt+=amt;ST.tx.unshift({t:'Transfer Web3→Spot (0% Fee)',a:'+'+amt+' USDT',tm:new Date().toLocaleTimeString()});save();sync();document.getElementById('xf-res').innerHTML='<div class=card style=border-color:var(--green);margin-bottom:8px><b class=up-txt>Transferred '+amt+' USDT to Exchange Spot</b></div>';msg('Transfer Complete')}else msg('Insufficient Balance')">Confirm 0% Fee Transfer</button></div>;
else if (type === 'conv') html = <div class="card"><div style="font-size:12px;color:var(--accent);margin-bottom:8px">Instant Convert Fee (${v.lv}): ${(v.conv*100).toFixed(2)}%</div><div class="ibox"><div class="ibox-lbl"><span>Pay USDT (Avail: ${ST.usdt.toFixed(2)})</span></div><input type="number" id="ca" value="1000"/></div><div class="ibox"><div class="ibox-lbl"><span>Receive Asset</span></div><select id="c-to"><option value="BTC">BTC</option><option value="ETH">ETH</option><option value="SOL">SOL</option><option value="NVDAx">NVDAx</option></select></div><div id="cv-res"></div><button class="btn-primary" style="width:100%" onclick="let amt=+document.getElementById('ca').value,tk=document.getElementById('c-to').value,mk=COINS.find(c=>c.s===tk);if(amt>0&&amt<=ST.usdt&&mk&&mk.pr>0){let fee=amt*${v.conv},net=amt-fee,out=net/mk.pr;ST.usdt-=amt;ST.holdings[tk]=(ST.holdings[tk]||0)+out;ST.tx.unshift({t:'Convert USDT→'+tk+' (Fee: '+fee.toFixed(2)+')',a:'-'+amt+' USDT',tm:new Date().toLocaleTimeString()});save();sync();document.getElementById('cv-res').innerHTML='<div class=card style=border-color:var(--green);margin-bottom:8px><b class=up-txt>Received '+out.toFixed(4)+' '+tk+' (Fee: $'+fee.toFixed(2)+')</b></div>';msg('Converted')}else msg('Invalid Amount')">Confirm Instant Convert</button></div>;
else if (type === 'por') html = <div class="card"><b>100% Merkle-Tree Proof of Reserves</b><p style="font-size:11.5px;color:var(--text-2);margin:6px 0">Audited On-Chain Custody Ratio:</p><div style="font-size:12px;line-height:2"><div style="display:flex;justify-content:space-between"><span>BTC Reserve Ratio</span><b class="up-txt">104.20%</b></div><div style="display:flex;justify-content:space-between"><span>ETH Reserve Ratio</span><b class="up-txt">102.85%</b></div><div style="display:flex;justify-content:space-between"><span>USDT / USDC Ratio</span><b class="up-txt">101.50%</b></div><div style="display:flex;justify-content:space-between"><span>Merkle Root Hash</span><b style="color:var(--accent)">0x8f94...c7e3</b></div></div></div>;
  else if (type === 'admin') html = ST.pendingTx.length ? ST.pendingTx.map((p,i)=><div class="card" style="border-color:rgba(245,158,11,0.35)"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>${p.kind} · ${p.coin} (${p.net})</b><b class="up-txt">${p.amt} USDT</b></div><div style="font-size:11px;color:var(--text-3);margin-bottom:8px">User: ${p.user} · ${p.tm}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn-primary" style="padding:7px;font-size:12px;background:var(--green);color:#03150e" onclick="approveTx(${i},true)">Approve</button><button class="card" style="padding:7px;margin:0;text-align:center;font-size:12px;color:var(--red);font-weight:700;cursor:pointer" onclick="approveTx(${i},false)">Reject</button></div></div>).join('') : 'No pending requests';
else if (type === 'dep' || type === 'wd') { const coins = Object.keys(NET_MAP); html = <div class="ibox"><div class="ibox-lbl"><span>Select Asset</span></div><select id="sel-coin" onchange="updNet('${type}')">${coins.map(c=>${c}).join('')}</select></div><div class="ibox"><div class="ibox-lbl"><span>Blockchain Network</span></div><select id="sel-net" onchange="updAddr('${type}')"></select></div><div id="net-box"></div>; setTimeout(() => updNet(type), 10); }
else if (type === 'bots') {
const activeHtml = ST.botList.map((b, idx) => <div class="card" style="border-color:rgba(16,185,129,0.35)"><div style="display:flex;justify-content:space-between"><b>${b.pair} · 24/7 Grid</b><span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">Running (${b.trades||1})</span></div><div style="font-size:11px;color:var(--text-3);margin:5px 0">Principal: ${b.amt} USDT · Profit: <b class="up-txt">+${(b.pnl||0).toFixed(2)} USDT</b></div><button class="back-btn" style="color:var(--red)" onclick="ST.usdt+=${b.amt};ST.bots=Math.max(0,ST.bots-${b.amt});ST.botList.splice(${idx},1);save();sync();inBackNav=true;openSub('Automated Quant Bots','bots');inBackNav=false;msg('Bot Stopped')">Stop Bot</button></div>).join('');
const logsHtml = ST.botLogs.length ? ST.botLogs.map(l => <div style="display:flex;justify-content:space-between;font-size:11px;padding:6px 0;border-bottom:1px solid var(--border)"><div><b class="${l.side.includes('BUY')?'up-txt':'dn-txt'}">${l.side}</b> ${l.pair} @ $${l.pr} (${l.tm})</div><b class="up-txt">+${l.profit} USDT</b></div>).join('') : 'Launch a bot to view live executions';
html = <div class="card"><div class="ibox"><div class="ibox-lbl"><span>Select Asset</span></div><select id="bot-pair"><option value="BTC/USDT">BTC/USDT · Spot Grid</option><option value="ETH/USDT">ETH/USDT · Trend Martingale</option><option value="SOL/USDT">SOL/USDT · Volatility Scalper</option><option value="NVDAx/USDT">NVDAx/USDT · 24H RWA Stock</option></select></div><div class="ibox"><div class="ibox-lbl"><span>Allocate USDT (${ST.usdt.toFixed(2)})</span></div><input type="number" id="bota" value="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('bota').value,pr=document.getElementById('bot-pair').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.bots+=v;ST.botList.unshift({pair:pr,amt:v,pnl:0,trades:1});ST.botLogs.unshift({pair:pr,side:'GRID BUY',pr:(COINS.find(c=>c.s===pr.split('/')[0])||{pr:100}).pr,profit:0,tm:new Date().toLocaleTimeString()});save();sync();inBackNav=true;openSub('Automated Quant Bots','bots');inBackNav=false;msg('Bot Started')}else msg('Insufficient USDT')">Start Automated Bot</button></div><div style="font-size:12px;font-weight:700;margin:8px 0">Running Bots (${ST.botList.length})</div>${activeHtml || '<div class="card" style="text-align:center;color:var(--text-3)">No running bots</div>'}<div class="card" style="padding:10px 12px"><div style="font-size:12px;font-weight:700;margin-bottom:4px">Live Bot Execution Orders</div>${logsHtml}</div>;
html = <div class="card"><b>${title}</b><div class="ibox" style="margin-top:10px"><div class="ibox-lbl"><span>Allocate USDT (${ST.usdt.toFixed(2)})</span></div><input type="number" id="alloc-v" value="1000"/></div><div id="alloc-res"></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('alloc-v').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.earn+=v;ST.tx.unshift({t:'${title}',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();document.getElementById('alloc-res').innerHTML='<div class=card style=border-color:var(--green);margin-bottom:8px><b class=up-txt>Confirmed · '+v+' USDT Allocated</b></div>';msg('Subscription Confirmed')}else msg('Insufficient USDT')">Confirm Subscription</button></div>;
} else if (type === 'box') html = <div class="card" style="text-align:center"><b>Welcome Mystery Box</b><p style="font-size:12px;color:var(--text-2);margin:8px 0">Claim instant USDT trading bonus.</p><div id="box-res"></div><button class="btn-primary" style="width:100%" onclick="ST.usdt+=25;ST.tx.unshift({t:'Mystery Box Reward',a:'+25.00 USDT',tm:new Date().toLocaleTimeString()});save();sync();document.getElementById('box-res').innerHTML='<div class=card style=border-color:var(--green);margin-bottom:8px><b class=up-txt>+25.00 USDT Credited</b></div>';msg('+25.00 USDT Claimed')">Open Mystery Box</button></div>;
else if (type === 'ref') html = <div class="card"><div style="font-size:12px;color:var(--text-2)">Referral Code (40% Commission)</div><div style="font-size:22px;font-weight:800;color:var(--accent);margin:8px 0">APEX8847</div><button class="btn-primary" style="width:100%" onclick="copyTxt('APEX8847')">Copy Referral Code</button></div>;
else if (type === 'about') html = <div class="card"><b>APEX Digital Holdings Inc.</b><p style="font-size:12px;color:var(--text-2);line-height:1.6;margin-top:6px">Registered in Delaware, USA · FinCEN MSB Registered.<br><b>Headquarters:</b> 100 Wall Street, Suite 2200, New York, NY 10005, United States.</p></div>;
else if (type === 'terms') html = <div class="card"><b>Terms of Service & Privacy Policy</b><p style="font-size:11.5px;color:var(--text-2);line-height:1.6;margin-top:6px">Governed by the laws of the State of New York, USA.</p></div>;
else if (type === 'his') html = ST.tx.map(r => <div class="card" style="display:flex;justify-content:space-between"><div><b style="font-size:12.5px">${r.t}</b><div style="font-size:10.5px;color:var(--text-3)">${r.tm}</div></div><b class="${r.a.startsWith('+')?'up-txt':'dn-txt'}">${r.a}</b></div>).join('');
openDrawer(title, html);
}
function upAvatar(inp) { if (!inp.files || !inp.files[0]) return; const r = new FileReader(); r.onload = e => { ST.avatar = e.target.result; save(); sync(); msg('Avatar Updated'); }; r.readAsDataURL(inp.files[0]); }
function updNet(type) { const c = document.getElementById('sel-coin').value; document.getElementById('sel-net').innerHTML = NET_MAP[c].map((n, i) => <option value="${i}">${n.net}</option>).join(''); updAddr(type); }
function updAddr(type) {
const c = document.getElementById('sel-coin').value, idx = +document.getElementById('sel-net').value, item = NET_MAP[c][idx];
document.getElementById('net-box').innerHTML = type === 'dep'
? <div class="card"><div style="font-size:11px;color:var(--text-3)">Deposit Address (${item.net})</div><div style="word-break:break-all;margin:8px 0;font-weight:700;color:var(--accent)">${item.addr}</div><div class="ibox"><div class="ibox-lbl"><span>Transfer Amount (USDT)</span></div><input type="number" id="dep-amt" value="2000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('dep-amt').value;if(v>0){ST.pendingTx.unshift({kind:'DEPOSIT',coin:'${c}',net:'${item.net}',amt:v,user:ST.email,tm:new Date().toLocaleTimeString()});save();document.getElementById('net-box').innerHTML='<div class=card style=border-color:var(--green)><b class=up-txt>Deposit Submitted (${c})</b><p style=font-size:12px;color:var(--text-2);margin-top:6px>Amount: '+v+' USDT · Tap Back when ready.</p></div>';msg('Submitted')}else msg('Invalid Amount')">I Have Transferred · Submit</button></div>
: <div class="ibox"><div class="ibox-lbl"><span>Destination Address</span></div><input placeholder="Paste ${c} address"/></div><div class="ibox"><div class="ibox-lbl"><span>Amount (${ST.usdt.toFixed(2)})</span><span>Fee: ${item.fee}</span></div><input type="number" id="wda" placeholder="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('wda').value;if(v>0&&v<=ST.usdt){ST.pendingTx.unshift({kind:'WITHDRAW',coin:'${c}',net:'${item.net}',amt:v,user:ST.email,tm:new Date().toLocaleTimeString()});save();document.getElementById('net-box').innerHTML='<div class=card style=border-color:var(--green)><b class=up-txt>Withdrawal Submitted</b><p style=font-size:12px;color:var(--text-2);margin-top:6px>Amount: '+v+' USDT · Tap Back to return.</p></div>';msg('Submitted')}else msg('Invalid Amount')">Submit Withdrawal</button>;
}
function approveTx(idx, ok) {
const item = ST.pendingTx[idx]; if (!item) return;
if (ok) {
if (item.kind === 'DEPOSIT') { ST.usdt += item.amt; ST.tx.unshift({ t: Approved Deposit (${item.coin}), a: +${item.amt.toFixed(2)} USDT, tm: new Date().toLocaleTimeString() }); }
else if (item.kind === 'WITHDRAW' && ST.usdt >= item.amt) { ST.usdt -= item.amt; ST.tx.unshift({ t: Approved Withdraw (${item.coin}), a: -${item.amt.toFixed(2)} USDT, tm: new Date().toLocaleTimeString() }); }
msg('Approved & Settled');
} else msg('Rejected');
ST.pendingTx.splice(idx, 1); save(); sync(); inBackNav = true; openSub('Admin Audit Console', 'admin'); inBackNav = false;
}
function setCat(c, b) { cat = c; document.querySelectorAll('#v-markets .stab').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function setSort(s, b) { srt = s; document.querySelectorAll('#v-markets .sbtn').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function renderM() {
const q = (document.getElementById('q').value || '').toLowerCase();
const row = c => <div class="mkt-row notranslate" translate="no" onclick="goTrade('${c.s}')"><div style="display:flex;align-items:center;gap:9px">${coinIconSVG(c.s,c.bg)}<div><div style="font-weight:700;font-size:13.5px">${c.s}/USDT</div><div style="font-size:11px;color:var(--text-3)">Vol ${c.vol}</div></div></div><div style="text-align:right;font-weight:700;font-size:13.5px">${c.pr>0?c.pr.toLocaleString('en-US',{minimumFractionDigits:c.dec,maximumFractionDigits:c.dec}):'--'}</div><div style="text-align:right"><span class="chg-pill ${c.chg>=0?'up':'dn'}">${c.chg>=0?'+':''}${c.chg.toFixed(2)}%</span></div></div>;
document.getElementById('hot-list').innerHTML = COINS.slice(0, 5).map(row).join('');
let l = COINS.filter(c => c.s.toLowerCase().includes(q));
if (cat === 'FAV') l = l.filter(c => c.fav); else if (cat !== 'SPOT') l = l.filter(c => c.cat === cat);
if (srt === 'UP') l = [...l].sort((a, b) => b.chg - a.chg);
document.getElementById('m-list').innerHTML = l.map(row).join('');
document.getElementById('rwa-stock-list').innerHTML = COINS.filter(c => c.cat === 'RWA').map(row).join('');
document.getElementById('home-no').innerHTML = <div class="card"><div style="font-size:10.5px;color:var(--accent);font-weight:700">WHALE ALERT · LIVE</div><b>Large BTC Institutional Transfer Detected on Mainnet</b></div><div class="card"><div style="font-size:10.5px;color:var(--green);font-weight:700">LAUNCHPAD LIVE</div><b>NEXUS AI Network (NEX) Subscription Open</b><button class="btn-primary" style="width:100%;margin-top:8px" onclick="openSub('Launchpad IEO','launch')">Join Launchpad</button></div>;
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
function setTMode(m, b) {
document.querySelectorAll('#v-trade .stab').forEach(e => e.classList.remove('on')); b.classList.add('on');
document.getElementById('tm').innerHTML = m.includes('Perp') ? ${m} · <select onchange="curLev=+this.value" style="background:rgba(56,189,248,0.18);color:var(--accent);border:none;border-radius:4px;font-weight:700"><option value="10">10x</option><option value="20" selected>20x</option><option value="50">50x</option><option value="100">100x</option></select> · +0.01% : m;
}                       
function setSide(s) {
  side = s;
  document.getElementById('sb').style.background = s === 'buy' ? 'var(--green)' : 'none';
  document.getElementById('ss').style.background = s === 'sell' ? 'var(--red)' : 'none';
  document.getElementById('subbtn').style.background = s === 'buy' ? 'var(--green)' : 'var(--red)';
  updBtn();
}
function updBtn() { document.getElementById('subbtn').innerText = (side === 'buy' ? t('buy') : t('sell')) + ' ' + cur.s; }
function fillPct(p) { const pr = +document.getElementById('ip').value || cur.pr; if (pr > 0) document.getElementById('ia').value = ((ST.usdt * p) / pr).toFixed(4); }

function order() {
  const p = +document.getElementById('ip').value, a = +document.getElementById('ia').value, sym = cur.s, v = getVIP();
  const isPerp = document.getElementById('tm').innerText.includes('Perp') || document.getElementById('tm').innerText.includes('永续');
  if (!a || a <= 0 || !p || p <= 0) return msg('Enter valid price & amount');
  if (isPerp) {
    const margin = (p * a) / curLev, fee = p * a * v.taker;
    if (margin + fee > ST.usdt) return msg('Insufficient Margin');
    ST.usdt -= (margin + fee);
    const liq = side === 'buy' ? +(p * (1 - 0.9 / curLev)).toFixed(cur.dec) : +(p * (1 + 0.9 / curLev)).toFixed(cur.dec);
    ST.futPos.unshift({ id: Date.now(), sym, side: side.toUpperCase(), lev: curLev, entry: cur.pr || p, size: a, margin, liq });
    ST.histOrds.unshift({ id: Date.now(), p: sym + ' PERP ' + curLev + 'x', s: side.toUpperCase(), pr: cur.pr || p, a, fee, tm: new Date().toLocaleTimeString() });
    document.getElementById('ia').value = ''; save(); sync(); showOrd('hist'); return msg(`Opened ${curLev}x ${side.toUpperCase()}`);
  }
  if (side === 'buy') {
    const fee = p * a * v.taker;
    if (p * a + fee > ST.usdt) return msg('Insufficient USDT');
    ST.usdt -= (p * a + fee);
    if (cur.pr > 0 && p >= cur.pr * 0.999) {
      ST.holdings[sym] = (ST.holdings[sym] || 0) + a;
      ST.histOrds.unshift({ id: Date.now(), p: sym + '/USDT', s: 'BUY', pr: cur.pr, a, fee, tm: new Date().toLocaleTimeString() });
      showOrd('hist'); msg(`Filled ${a} ${sym} @ $${cur.pr}`);
    } else {
      ST.ords.unshift({ id: Date.now(), p: sym + '/USDT', s: 'BUY', pr: p, a, fee: p * a * v.maker, tm: new Date().toLocaleTimeString() });
      showOrd('open'); msg('Limit Buy Placed');
    }
  } else {
    const held = ST.holdings[sym] || 0;
    if (a > held) return msg(`Insufficient ${sym}`);
    ST.holdings[sym] = held - a;
    if (cur.pr > 0 && p <= cur.pr * 1.001) {
      const fee = cur.pr * a * v.taker;
      ST.usdt += (cur.pr * a - fee);
      ST.histOrds.unshift({ id: Date.now(), p: sym + '/USDT', s: 'SELL', pr: cur.pr, a, fee, tm: new Date().toLocaleTimeString() });
      showOrd('hist'); msg(`Sold ${a} ${sym} @ $${cur.pr}`);
    } else {
      ST.ords.unshift({ id: Date.now(), p: sym + '/USDT', s: 'SELL', pr: p, a, fee: p * a * v.maker, tm: new Date().toLocaleTimeString() });
      showOrd('open'); msg('Limit Sell Placed');
    }
  }
  document.getElementById('ia').value = ''; save(); sync();
}
function showOrd(t, b) {
  const tabs = document.querySelectorAll('#v-trade .sbtn');
  if (b) { tabs.forEach(e => e.classList.remove('on')); b.classList.add('on'); }
  else if (tabs.length >= 2) { tabs.forEach(e => e.classList.remove('on')); if (t === 'open') tabs[0].classList.add('on'); else tabs[1].classList.add('on'); }
  document.getElementById('oc').innerText = ST.ords.length + ST.futPos.length;
  const posHtml = ST.futPos.map((fp, idx) => {
    const mk = COINS.find(x => x.s === fp.sym) || { pr: fp.entry };
    const pnl = fp.side === 'BUY' ? (mk.pr - fp.entry) * fp.size : (fp.entry - mk.pr) * fp.size;
    return `<div class="card" style="border-color:rgba(56,189,248,0.35);margin-bottom:8px"><div style="display:flex;justify-content:space-between"><b>${fp.side} ${fp.sym} PERP (${fp.lev}x)</b><b class="${pnl>=0?'up-txt':'dn-txt'}">${pnl>=0?'+':''}${pnl.toFixed(2)} USDT</b></div><div style="font-size:11px;color:var(--text-3);margin:4px 0">Entry: $${fp.entry} · Liq: $${fp.liq} · Margin: $${fp.margin.toFixed(2)}</div><button class="back-btn" style="width:100%" onclick="ST.usdt+=Math.max(0,${fp.margin+pnl});ST.futPos.splice(${idx},1);save();sync();showOrd('open');msg('Position Closed')">Close Position & Settle PnL</button></div>`;
  }).join('');
  const box = document.getElementById('obox');
  box.innerHTML = trText(t === 'open'
    ? (posHtml + (ST.ords.map(o => `<div class="mkt-row" style="grid-template-columns:1fr auto" onclick="openOrderDetail(${o.id},false)"><div><b class="${o.s==='BUY'?'up-txt':'dn-txt'}">${o.s} ${o.p}</b><div style="font-size:11px;color:var(--text-3)">Limit: $${o.pr} × ${o.a}</div></div><span style="color:var(--accent);font-size:11.5px;font-weight:700">Detail ›</span></div>`).join('') || (!posHtml ? '<div style="padding:12px;text-align:center;color:var(--text-3);font-size:12px">No open orders</div>' : '')))
    : (ST.histOrds.map(o => `<div class="mkt-row" style="grid-template-columns:1fr auto" onclick="openOrderDetail(${o.id},true)"><div><b class="${o.s==='BUY'?'up-txt':'dn-txt'}">${o.s} ${o.p}</b><div style="font-size:11px;color:var(--text-3)">Filled @ $${o.pr} × ${o.a} · ${o.tm}</div></div><span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">Filled ›</span></div>`).join('') || '<div style="padding:12px;text-align:center;color:var(--text-3);font-size:12px">No order history yet</div>'));
}

function ob() {
  if (cur.pr <= 0) return;
  let a = '', b = '';
  for (let i = 4; i >= 1; i--) { const p = (cur.pr * (1 + i * 0.0004)).toFixed(cur.dec); a += `<div class="ob-row" style="cursor:pointer" onclick="document.getElementById('ip').value='${p}';msg('Price: $${p}')"><div class="ob-bar" style="width:${30+i*14}%;background:var(--red)"></div><span class="dn-txt">${p}</span><span>${(Math.random()*1.5+.1).toFixed(3)}</span></div>`; }
  for (let i = 1; i <= 4; i++) { const p = (cur.pr * (1 - i * 0.0004)).toFixed(cur.dec); b += `<div class="ob-row" style="cursor:pointer" onclick="document.getElementById('ip').value='${p}';msg('Price: $${p}')"><div class="ob-bar" style="width:${30+i*14}%;background:var(--green)"></div><span class="up-txt">${p}</span><span>${(Math.random()*1.5+.1).toFixed(3)}</span></div>`; }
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
  const bar = document.getElementById('ohlc-bar');
  if (bar && cur.pr > 0) bar.innerHTML = `<span style="color:#f59e0b">MA5: <b>${(cur.pr*1.0008).toFixed(cur.dec)}</b></span> <span style="color:#38bdf8;margin-left:8px">MA10: <b>${(cur.pr*0.9985).toFixed(cur.dec)}</b></span>`;
}
function inspectCandle(e) { const idx = Math.min(23, Math.max(0, Math.floor((e.offsetX / e.target.clientWidth) * 24))); if (lastCandles[idx]) document.getElementById('ohlc-bar').innerHTML = `<span>O:<b>${lastCandles[idx].o}</b></span> <span>C:<b style="color:var(--green)">${lastCandles[idx].c}</b></span>`; }
function toggleEye() { hideBal = !hideBal; document.getElementById('eye-btn').innerText = hideBal ? 'Show' : 'Hide'; sync(); }
function sync() {
  let holdUsd = 0, holdHtml = '';
  Object.keys(ST.holdings || {}).forEach(sym => {
    const qty = ST.holdings[sym] || 0;
    if (sym !== 'USDT' && qty > 0) {
      const c = COINS.find(x => x.s === sym) || { pr: 0, bg: '#2563eb', dec: 2 }, val = qty * c.pr;
      holdUsd += val;
      holdHtml += `<div class="mkt-row notranslate" translate="no" onclick="goTrade('${sym}')"><div style="display:flex;align-items:center;gap:9px">${coinIconSVG(sym,c.bg)}<div><b>${sym}</b><div style="font-size:11px;color:var(--text-3)">${qty.toFixed(4)} ${sym}</div></div></div><div style="text-align:right"><b>$${val.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</b><div style="font-size:10.5px;color:var(--text-3)">$${c.pr.toFixed(c.dec)}</div></div><div style="text-align:right"><span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">Trade ›</span></div></div>`;
    }
  });
  const earnTot = (ST.earn||0) + (ST.dca||0), tot = (ST.usdt||0) + earnTot + (ST.bots||0) + holdUsd;
  const f = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById('home-bal').innerText = hideBal ? '******' : '\$' + f(tot);
  document.getElementById('ptot').innerText = hideBal ? '******' : '\$' + f(tot);
  document.getElementById('psp').innerText = f(ST.usdt); document.getElementById('prw').innerText = f(earnTot); document.getElementById('pbot').innerText = f(ST.bots);
  document.getElementById('av').innerText = f(ST.usdt) + ' USDT'; document.getElementById('wu').innerText = f(ST.usdt); document.getElementById('wb').innerText = (ST.holdings.BTC || 0).toFixed(4);
  document.getElementById('top-avatar').innerHTML = ST.avatar ? `<img src="${ST.avatar}"/>` : ST.name[0].toUpperCase();
  let box = document.getElementById('dyn-holdings');
  if (!box && document.getElementById('assets-ex-mode')) { box = document.createElement('div'); box.id = 'dyn-holdings'; box.className = 'card'; box.style.padding = '10px 12px'; document.getElementById('assets-ex-mode').appendChild(box); }
  if (box) box.innerHTML = trText(`<div style="font-size:12px;font-weight:700;margin-bottom:6px">Spot & RWA Token Holdings</div>`) + (holdHtml || '<div style="font-size:11.5px;color:var(--text-3);padding:6px 0">No token holdings yet</div>');
}
function copyTxt(t) { navigator.clipboard?.writeText(t); msg('Copied: ' + t); }
function msg(m) { const t = document.getElementById('toast'); t.innerText = m; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 1800); }

setInterval(() => {
  if (!ST.botList.length) return;
  const bot = ST.botList[Math.floor(Math.random() * ST.botList.length)], sym = bot.pair.split('/')[0], mk = COINS.find(c => c.s === sym) || COINS[0];
  const profit = +(bot.amt * (0.0012 + Math.random() * 0.0025)).toFixed(2);
  bot.pnl = +((bot.pnl || 0) + profit).toFixed(2); bot.trades = (bot.trades || 0) + 1; ST.usdt += profit;
  ST.botLogs.unshift({ pair: bot.pair, side: bot.trades % 2 === 0 ? 'GRID SELL' : 'GRID BUY', pr: mk.pr, profit, tm: new Date().toLocaleTimeString() });
  if (ST.botLogs.length > 30) ST.botLogs.pop(); save(); sync();
}, 8000);

async function liveTick() {
  let ok = false;
  try {
    const r = await fetch('https://binance.com');
    const arr = await r.json();
    if (Array.isArray(arr) && arr.length > 0) {
      const map = {}; arr.forEach(item => { if (item.symbol.endsWith('USDT')) map[item.symbol.replace('USDT', '')] = item; });
      COINS.forEach(c => { if (map[c.s]) { c.pr = parseFloat(map[c.s].lastPrice); c.chg = parseFloat(map[c.s].priceChangePercent); const qv = parseFloat(map[c.s].quoteVolume); if (qv > 0) c.vol = qv >= 1e9 ? (qv/1e9).toFixed(2)+'B' : (qv/1e6).toFixed(1)+'M'; } });
      ok = true;
    }
  } catch (e) {}
  if (!ok) {
    try {
      const r2 = await fetch('https://okx.com');
      const j2 = await r2.json();
      if (j2 && j2.data) {
        const map2 = {}; j2.data.forEach(item => { if (item.instId.endsWith('-USDT')) map2[item.instId.replace('-USDT', '')] = item; });
        COINS.forEach(c => { if (map2[c.s]) { const last = parseFloat(map2[c.s].last), open = parseFloat(map2[c.s].open24h); c.pr = last; c.chg = open > 0 ? ((last - open) / open) * 100 : 0; } });
      }
    } catch (e) {}
  }
  COINS.forEach(c => { if (RWA_24H[c.s]) c.pr = +(c.pr * (1 + (Math.random() - 0.498) * 0.0015)).toFixed(c.dec); });
  for (let i = ST.ords.length - 1; i >= 0; i--) {
const o = ST.ords[i], mk = COINS.find(x => x.s + '/USDT' === o.p);
if (mk && ((o.s === 'BUY' && o.pr >= mk.pr) || (o.s === 'SELL' && o.pr <= mk.pr))) {
if (o.s === 'BUY') ST.holdings[mk.s] = (ST.holdings[mk.s] || 0) + o.a; else ST.usdt += o.pr * o.a;
ST.histOrds.unshift({ ...o, tm: new Date().toLocaleTimeString() }); ST.ords.splice(i, 1); save(); sync(); showOrd('open');
}
}
renderM(); sync(); ob();
if (cur.pr > 0) { const pFmt = cur.pr.toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec }); document.getElementById('tpr').innerText = pFmt; document.getElementById('mid').innerText = pFmt; }
}
const rwaFund = document.getElementById('rwa-fund');
if (rwaFund) rwaFund.innerHTML = <div class="card" style="border-color:rgba(56,189,248,0.35)"><div style="display:flex;justify-content:space-between"><b>APEX U.S. Treasury Yield Fund</b><span class="chg-pill up" style="min-width:auto;padding:2px 7px">5.80% APY</span></div><p style="font-size:11.5px;color:var(--text-2);margin:6px 0">100% backed by short-term U.S. T-Bills · Daily USDT payout.</p><button class="btn-primary" style="width:100%" onclick="openSub('APEX U.S. Treasury Fund','fund')">Subscribe Fund</button></div><div class="card" style="border-color:rgba(16,185,129,0.35)"><div style="display:flex;justify-content:space-between"><b>AI & Semiconductor Alpha Fund</b><span class="chg-pill up" style="min-width:auto;padding:2px 7px">+24.6% 30D</span></div><p style="font-size:11.5px;color:var(--text-2);margin:6px 0">Algorithmic basket of NVDAx, MSFTx, AAPLx & AI tokens.</p><button class="btn-primary" style="width:100%" onclick="openSub('AI & Semiconductor Fund','fund')">Subscribe Fund</button></div>;
if (ST.logged) document.getElementById('auth-gate').classList.add('hide');
renderM(); sync(); showOrd('open'); ob(); drawKline(); liveTick(); setInterval(liveTick, 4000);
// ================= 兼容映射：打通 index.html 所有新旧按钮名称 =================
const renderWeb3App = launchStandaloneWeb3;
const switchAssetsMode = m => m === 'web3' ? launchStandaloneWeb3() : exitStandaloneWeb3();
const openW3Action = act => { launchStandaloneWeb3(); renderW3Standalone(act); };

 
