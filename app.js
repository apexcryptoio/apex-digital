const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'YOUR_ANON_KEY';

const I18N = {
  en: { auth_title:'Institutional Digital Asset & RWA Portal', auth_sub:'U.S. FinCEN MSB Registered · Multi-Chain Custody', sign_in:'Sign In', register:'Create Account', reset_pw:'Reset Password', email_lbl:'Email / Account', pw_lbl:'Password', forgot_q:'Forgot?', code_lbl:'Email Code', send_code:'Send Code', new_pw:'New Password', confirm_reset:'Confirm Reset Password', mode_ex:'Exchange', mode_w3:'Web3 Wallet', ov:'Overview', no:'Announcements', vp:'VIP & Referral', est_tot:'Est. Total Value (USD)', dep:'Deposit', wd:'Withdraw', conv:'Convert', bots:'Bots', hot:'Hot Markets', view_all:'All 100 Pairs ›', tab_spot:'Spot', tab_fut:'Perpetual', tab_fav:'Favorites', buy:'Buy', sell:'Sell', avail:'Avail', nh:'Home', nm:'Markets', nt:'Trade', nr:'RWA & AI', np:'Assets' },
  'zh-TW': { auth_title:'機構級數字資產與 RWA 門戶', auth_sub:'美國 FinCEN MSB 註冊 · 多鏈託管', sign_in:'登入', register:'註冊賬戶', reset_pw:'重置密碼', email_lbl:'郵箱 / 賬號', pw_lbl:'密碼', forgot_q:'忘記密碼？', code_lbl:'郵箱驗證碼', send_code:'發送驗證碼', new_pw:'新密碼', confirm_reset:'確認重置密碼', mode_ex:'交易所', mode_w3:'Web3 錢包', ov:'總覽', no:'公告中心', vp:'VIP 與返佣', est_tot:'總資產估值 (USD)', dep:'充幣', wd:'提現', conv:'閃兌', bots:'交易機器人', hot:'熱門行情', view_all:'全部 100 幣種 ›', tab_spot:'現貨', tab_fut:'永續合約', tab_fav:'自選', buy:'買入', sell:'賣出', avail:'可用', nh:'首頁', nm:'市場', nt:'交易', nr:'RWA & AI', np:'資產' },
  'zh-CN': { auth_title:'机构级数字资产与 RWA 门户', auth_sub:'美国 FinCEN MSB 注册 · 多链托管', sign_in:'登录', register:'注册账户', reset_pw:'重置密码', email_lbl:'邮箱 / 账号', pw_lbl:'密码', forgot_q:'忘记密码？', code_lbl:'邮箱验证码', send_code:'发送验证码', new_pw:'新密码', confirm_reset:'确认重置密码', mode_ex:'交易所', mode_w3:'Web3 钱包', ov:'总览', no:'公告中心', vp:'VIP 与返佣', est_tot:'总资产估值 (USD)', dep:'充币', wd:'提现', conv:'闪兑', bots:'交易机器人', hot:'热门行情', view_all:'全部 100 币种 ›', tab_spot:'现货', tab_fut:'永续合约', tab_fav:'自选', buy:'买入', sell:'卖出', avail:'可用', nh:'首页', nm:'市场', nt:'交易', nr:'RWA & AI', np:'资产' },
  ja: { auth_title:'機関投資家向けデジタル資産・RWAポータル', auth_sub:'米国FinCEN MSB登録済み · マルチチェーン管理', sign_in:'ログイン', register:'新規登録', reset_pw:'パスワード再設定', email_lbl:'メールアドレス', pw_lbl:'パスワード', forgot_q:'忘れた場合', code_lbl:'認証コード', send_code:'コード送信', new_pw:'新しいパスワード', confirm_reset:'再設定を確定', mode_ex:'取引所', mode_w3:'Web3ウォレット', ov:'概要', no:'お知らせ', vp:'VIP・紹介', est_tot:'総資産評価額 (USD)', dep:'入金', wd:'出金', conv:'両替', bots:'取引ボット', hot:'注目銘柄', view_all:'全100銘柄 ›', tab_spot:'現物', tab_fut:'無期限先物', tab_fav:'お気に入り', buy:'買い', sell:'売り', avail:'利用可能', nh:'ホーム', nm:'市場', nt:'取引', nr:'RWA & AI', np:'資産' },
  ko: { auth_title:'기관급 디지털 자산 및 RWA 포털', auth_sub:'미국 FinCEN MSB 등록 · 멀티체인 수탁', sign_in:'로그인', register:'회원가입', reset_pw:'비밀번호 재설정', email_lbl:'이메일 / 계정', pw_lbl:'비밀번호', forgot_q:'비밀번호 찾기', code_lbl:'인증 코드', send_code:'코드 전송', new_pw:'새 비밀번호', confirm_reset:'재설정 확인', mode_ex:'거래소', mode_w3:'Web3 지갑', ov:'개요', no:'공지사항', vp:'VIP 및 추천', est_tot:'총 보유 자산 (USD)', dep:'입금', wd:'출금', conv:'변환', bots:'거래 봇', hot:'인기 마켓', view_all:'전체 100개 종목 ›', tab_spot:'현물', tab_fut:'무기한 선물', tab_fav:'즐겨찾기', buy:'매수', sell:'매도', avail:'가용', nh:'홈', nm:'마켓', nt:'거래', nr:'RWA & AI', np:'자산' },
  vi: { auth_title:'Cổng Tài Sản Số & RWA Tổ Chức', auth_sub:'Đăng ký FinCEN Hoa Kỳ · Lưu ký đa chuỗi', sign_in:'Đăng nhập', register:'Tạo tài khoản', reset_pw:'Đặt lại mật khẩu', email_lbl:'Email / Tài khoản', pw_lbl:'Mật khẩu', forgot_q:'Quên?', code_lbl:'Mã xác minh', send_code:'Gửi mã', new_pw:'Mật khẩu mới', confirm_reset:'Xác nhận đặt lại', mode_ex:'Sàn giao dịch', mode_w3:'Ví Web3', ov:'Tổng quan', no:'Thông báo', vp:'VIP & Giới thiệu', est_tot:'Tổng giá trị ước tính (USD)', dep:'Nạp tiền', wd:'Rút tiền', conv:'Chuyển đổi', bots:'Bot giao dịch', hot:'Thị trường hot', view_all:'Tất cả 100 cặp ›', tab_spot:'Giao ngay', tab_fut:'Hợp đồng', tab_fav:'Yêu thích', buy:'Mua', sell:'Bán', avail:'Khả dụng', nh:'Trang chủ', nm:'Thị trường', nt:'Giao dịch', nr:'RWA & AI', np:'Tài sản' },
  th: { auth_title:'พอร์ทัลสินทรัพย์ดิจิทัลและ RWA ระดับสถาบัน', auth_sub:'จดทะเบียน FinCEN สหรัฐฯ', sign_in:'เข้าสู่ระบบ', register:'สมัครสมาชิก', reset_pw:'รีเซ็ตรหัสผ่าน', email_lbl:'อีเมล', pw_lbl:'รหัสผ่าน', forgot_q:'ลืมรหัสผ่าน?', code_lbl:'รหัสยืนยัน', send_code:'ส่งรหัส', new_pw:'รหัสผ่านใหม่', confirm_reset:'ยืนยันการรีเซ็ต', mode_ex:'กระดานเทรด', mode_w3:'กระเป๋า Web3', ov:'ภาพรวม', no:'ประกาศ', vp:'VIP และแนะนำ', est_tot:'มูลค่าทรัพย์สินรวม (USD)', dep:'ฝากเงิน', wd:'ถอนเงิน', conv:'แลกเปลี่ยน', bots:'บอทเทรด', hot:'ตลาดยอดนิยม', view_all:'ทั้งหมด 100 คู่ ›', tab_spot:'สปอต', tab_fut:'ฟิวเจอร์ส', tab_fav:'รายการโปรด', buy:'ซื้อ', sell:'ขาย', avail:'ที่ใช้ได้', nh:'หน้าแรก', nm:'ตลาด', nt:'เทรด', nr:'RWA & AI', np:'สินทรัพย์' },
  id: { auth_title:'Portal Aset Digital & RWA Institusional', auth_sub:'Terdaftar FinCEN AS · Kustodi Multi-Rantai', sign_in:'Masuk', register:'Buat Akun', reset_pw:'Atur Ulang Sandi', email_lbl:'Email / Akun', pw_lbl:'Kata Sandi', forgot_q:'Lupa?', code_lbl:'Kode Verifikasi', send_code:'Kirim Kode', new_pw:'Sandi Baru', confirm_reset:'Konfirmasi Sandi', mode_ex:'Bursa', mode_w3:'Dompet Web3', ov:'Ringkasan', no:'Pengumuman', vp:'VIP & Referral', est_tot:'Estimasi Total Aset (USD)', dep:'Setor', wd:'Tarik', conv:'Konversi', bots:'Bot Trading', hot:'Pasar Populer', view_all:'Semua 100 Pasangan ›', tab_spot:'Spot', tab_fut:'Perpetual', tab_fav:'Favorit', buy:'Beli', sell:'Jual', avail:'Tersedia', nh:'Beranda', nm:'Pasar', nt:'Trading', nr:'RWA & AI', np:'Aset' },
  es: { auth_title:'Portal Institucional de Activos Digitales y RWA', auth_sub:'Registrado en FinCEN EE. UU.', sign_in:'Iniciar Sesión', register:'Crear Cuenta', reset_pw:'Restablecer Contraseña', email_lbl:'Correo Electrónico', pw_lbl:'Contraseña', forgot_q:'¿Olvidó?', code_lbl:'Código', send_code:'Enviar Código', new_pw:'Nueva Contraseña', confirm_reset:'Confirmar', mode_ex:'Exchange', mode_w3:'Billetera Web3', ov:'Resumen', no:'Anuncios', vp:'VIP y Referidos', est_tot:'Valor Total Est. (USD)', dep:'Depositar', wd:'Retirar', conv:'Convertir', bots:'Bots', hot:'Mercados Top', view_all:'Los 100 Pares ›', tab_spot:'Spot', tab_fut:'Perpetuos', tab_fav:'Favoritos', buy:'Comprar', sell:'Vender', avail:'Disp.', nh:'Inicio', nm:'Mercados', nt:'Operar', nr:'RWA & AI', np:'Activos' },
  ru: { auth_title:'Институциональный портал цифровых активов и RWA', auth_sub:'Регистрация FinCEN США', sign_in:'Войти', register:'Регистрация', reset_pw:'Сброс пароля', email_lbl:'Email / Аккаунт', pw_lbl:'Пароль', forgot_q:'Забыли?', code_lbl:'Код подтверждения', send_code:'Отправить код', new_pw:'Новый пароль', confirm_reset:'Подтвердить', mode_ex:'Биржа', mode_w3:'Web3 Кошелек', ov:'Обзор', no:'Новости', vp:'VIP и Рефералы', est_tot:'Общая стоимость (USD)', dep:'Депозит', wd:'Вывод', conv:'Обмен', bots:'Боты', hot:'Популярное', view_all:'Все 100 пар ›', tab_spot:'Спот', tab_fut:'Фьючерсы', tab_fav:'Избранное', buy:'Купить', sell:'Продать', avail:'Доступно', nh:'Главная', nm:'Рынки', nt:'Торговля', nr:'RWA & AI', np:'Активы' },
  ar: { auth_title:'البوابة المؤسسية للأصول الرقمية و RWA', auth_sub:'مسجل لدى FinCEN الأمريكية', sign_in:'تسجيل الدخول', register:'إنشاء حساب', reset_pw:'إعادة تعيين كلمة المرور', email_lbl:'البريد الإلكتروني', pw_lbl:'كلمة المرور', forgot_q:'نسيت؟', code_lbl:'رمز التحقق', send_code:'إرسال الرمز', new_pw:'كلمة المرور الجديدة', confirm_reset:'تأكيد', mode_ex:'المنصة', mode_w3:'محفظة Web3', ov:'نظرة عامة', no:'إعلانات', vp:'VIP والإحالة', est_tot:'إجمالي القيمة (USD)', dep:'إيداع', wd:'سحب', conv:'تحويل', bots:'روبوتات', hot:'الأسواق النشطة', view_all:'جميع 100 زوج ›', tab_spot:'فوري', tab_fut:'عقود دائمة', tab_fav:'المفضلة', buy:'شراء', sell:'بيع', avail:'متاح', nh:'الرئيسية', nm:'الأسواق', nt:'تداول', nr:'RWA & AI', np:'الأصول' }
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
  { s:'BTC', id:'bitcoin', pr:96420.50, chg:2.14, bg:'#f7931a', cat:'SPOT', fav:1, dec:2, vol:'1.85B' },
  { s:'ETH', id:'ethereum', pr:3412.80, chg:1.68, bg:'#627eea', cat:'SPOT', fav:1, dec:2, vol:'940.2M' },
  { s:'SOL', id:'solana', pr:238.45, chg:4.52, bg:'#8b5cf6', cat:'SPOT', fav:1, dec:2, vol:'612.8M' },
  { s:'BNB', id:'binancecoin', pr:654.20, chg:0.85, bg:'#eab308', cat:'SPOT', fav:0, dec:2, vol:'310.5M' },
  { s:'XRP', id:'ripple', pr:2.4210, chg:6.18, bg:'#3b82f6', cat:'SPOT', fav:1, dec:4, vol:'890.4M' },
  { s:'TON', id:'the-open-network', pr:6.18, chg:3.12, bg:'#0ea5e9', cat:'SPOT', fav:0, dec:2, vol:'185.0M' },
  { s:'DOGE', id:'dogecoin', pr:0.4125, chg:-1.45, bg:'#ca8a04', cat:'FUT', fav:0, dec:4, vol:'520.3M' },
  { s:'ADA', id:'cardano', pr:1.0840, chg:2.90, bg:'#2563eb', cat:'SPOT', fav:0, dec:4, vol:'290.1M' },
  { s:'AVAX', id:'avalanche-2', pr:44.60, chg:-0.82, bg:'#ef4444', cat:'FUT', fav:0, dec:2, vol:'175.6M' },
  { s:'TRX', id:'tron', pr:0.2045, chg:1.15, bg:'#dc2626', cat:'SPOT', fav:0, dec:4, vol:'210.8M' },
  { s:'LINK', id:'chainlink', pr:18.92, chg:3.74, bg:'#1d4ed8', cat:'SPOT', fav:0, dec:2, vol:'142.3M' },
  { s:'DOT', id:'polkadot', pr:8.65, chg:1.22, bg:'#db2777', cat:'SPOT', fav:0, dec:2, vol:'98.4M' },
  { s:'SUI', id:'sui', pr:3.8420, chg:5.40, bg:'#0284c7', cat:'FUT', fav:1, dec:4, vol:'410.2M' },
  { s:'PEPE', id:'pepe', pr:0.0000214, chg:8.65, bg:'#16a34a', cat:'FUT', fav:0, dec:7, vol:'680.5M' },
  { s:'NVDAx', id:'', pr:142.80, chg:3.45, bg:'#10b981', cat:'RWA', fav:1, dec:2, vol:'320.4M' },
  { s:'AAPLx', id:'', pr:236.50, chg:1.12, bg:'#334155', cat:'RWA', fav:1, dec:2, vol:'285.1M' },
  { s:'TSLAx', id:'', pr:352.40, chg:4.88, bg:'#e11d48', cat:'RWA', fav:1, dec:2, vol:'490.6M' },
  { s:'MSFTx', id:'', pr:428.90, chg:0.95, bg:'#0284c7', cat:'RWA', fav:0, dec:2, vol:'195.2M' },
  { s:'AMZNx', id:'', pr:208.15, chg:1.76, bg:'#d97706', cat:'RWA', fav:0, dec:2, vol:'178.9M' },
  { s:'GOOGLx', id:'', pr:174.30, chg:1.34, bg:'#2563eb', cat:'RWA', fav:0, dec:2, vol:'164.0M' },
  { s:'METAx', id:'', pr:582.60, chg:2.10, bg:'#1d4ed8', cat:'RWA', fav:0, dec:2, vol:'152.7M' },
  { s:'QQQx', id:'', pr:506.80, chg:1.58, bg:'#4f46e5', cat:'RWA', fav:0, dec:2, vol:'210.3M' },
  { s:'SPYx', id:'', pr:598.40, chg:0.88, bg:'#0f766e', cat:'RWA', fav:0, dec:2, vol:'245.8M' },
  { s:'PAXG', id:'pax-gold', pr:2685.40, chg:0.65, bg:'#eab308', cat:'RWA', fav:1, dec:2, vol:'112.4M' },
  { s:'USTB', id:'', pr:1.0042, chg:0.02, bg:'#059669', cat:'RWA', fav:0, dec:4, vol:'88.5M' }
];
const EXTRA_SYMS = ['ARB','OP','APT','NEAR','UNI','AAVE','RENDER','FET','INJ','TIA','SEI','WIF','SHIB','LTC','BCH','ATOM','FIL','ICP','HBAR','VET','ALGO','STX','IMX','MKR','GRT','SAND','MANA','GALA','CRV','LDO','PENDLE','ONDO','ENA','JUP','PYTH','WLD','STRK','ZK','EIGEN','BONK','FLOKI','JASMY','RUNE','FTM','EGLD','FLOW','THETA','AXS','CHZ','ENS','DYDX','GMX','SNX','COMP','1INCH','ZRO','BLAST','ORDI','SATS','KAS','TAO','AR','AKT','MINA','KAVA','ZIL','QTUM','ONT','ICX','WAVES','ZEC','DASH','XMR','EOS','NEO'];
const COINS = [...BASE_COINS];
EXTRA_SYMS.forEach((sym, idx) => {
  COINS.push({ s:sym, id:'', pr:+(1.25+(idx*3.17)%145).toFixed(idx%3===0?4:2), chg:+(((idx*7)%15)-5.4).toFixed(2), bg:['#2563eb','#7c3aed','#0891b2','#059669','#d97706','#dc2626'][idx%6], cat:idx%3===0?'FUT':'SPOT', fav:0, dec:idx%3===0?4:2, vol:(18+(idx*9)%190).toFixed(1)+'M' });
});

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

let ST = JSON.parse(localStorage.getItem('APEX_FINAL_V1') || 'null') || {
  logged: false, email: 'alex.trader@apexdigital.us', name: 'Alex Trader', avatar: '',
  usdt: 10000, btc: 0, earn: 0, bots: 0, ords: [],
  tx: [{ t: 'Deposit · USDT (TRC20)', a: '+10,000.00 USDT', tm: '2026-12-03 00:00' }]
};
let cur = COINS[0], cat = 'SPOT', srt = 'ALL', side = 'buy', mode = 'exchange', hideBal = false, curTF = 1, showBoll = false, lastCandles = [];

function save() { localStorage.setItem('APEX_FINAL_V1', JSON.stringify(ST)); }
function setLang(l) {
  document.getElementById('langSel').value = l; document.getElementById('authLangSel').value = l;
  const d = I18N[l] || I18N.en;
  document.querySelectorAll('[data-k]').forEach(el => { if (d[el.dataset.k]) el.innerText = d[el.dataset.k]; });
  updBtn();
}
function switchAuthTab(t) { ['login','reg','reset'].forEach(k => { document.getElementById('atab-'+k).classList.toggle('on', k===t); document.getElementById('auth-form-'+k).style.display = k===t?'block':'none'; }); }
function sendCode(id) { document.getElementById(id).value = '849201'; msg('Verification Code Sent: 849201'); }
function doLogin() { const e = document.getElementById('l-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; save(); document.getElementById('auth-gate').classList.add('hide'); msg('Welcome to APEX DIGITAL'); }
function doRegister() { const e = document.getElementById('r-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; ST.name = e.split('@')[0]; save(); document.getElementById('auth-gate').classList.add('hide'); sync(); msg('Account Created'); }
function doResetPw() { msg('Password Reset Successful'); switchAuthTab('login'); }
function goMain(t) { closeSub(); document.querySelectorAll('.view, .nbtn').forEach(el => el.classList.remove('on')); document.getElementById('v-'+t).classList.add('on'); document.getElementById('n-'+t).classList.add('on'); }
function goPanel(v, p, btn) { const el = document.getElementById('v-'+v); el.querySelectorAll('.stab, .panel').forEach(e => e.classList.remove('on')); btn.classList.add('on'); document.getElementById(v+'-'+p).classList.add('on'); }
function openModeSheet() { document.getElementById('mode-sheet').classList.add('on'); }
function closeModeSheet() { document.getElementById('mode-sheet').classList.remove('on'); }
function switchMode(m) {
  mode = m; closeModeSheet();
  document.getElementById('opt-ex').classList.toggle('active', m==='exchange');
  document.getElementById('opt-w3').classList.toggle('active', m==='web3');
  const d = I18N[document.getElementById('langSel').value] || I18N.en;
  document.getElementById('cur-mode-txt').innerText = m==='exchange' ? d.mode_ex : d.mode_w3;
  document.getElementById('assets-ex-mode').style.display = m==='exchange' ? 'block' : 'none';
  document.getElementById('assets-web3-mode').style.display = m==='web3' ? 'block' : 'none';
  if (m==='web3') goMain('profile');
}
function openUserCenter() {
  document.getElementById('dtitle').innerText = 'User Center';
  const av = ST.avatar ? `<img src="${ST.avatar}" style="width:100%;height:100%;object-fit:cover"/>` : ST.name[0].toUpperCase();
  document.getElementById('dbody').innerHTML = `
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer" onclick="openSub('Edit Profile','editprof')">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="width:48px;height:48px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#2563eb,#0284c7);display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800">${av}</div>
        <div><b style="font-size:15.5px">${ST.name}</b> <span class="chg-pill up" style="min-width:auto;padding:2px 6px;font-size:10px">VIP 1</span><div style="font-size:11.5px;color:var(--text-3);margin-top:2px">UID: 88472931 · ${ST.email}</div></div>
      </div>
      <span style="color:var(--accent);font-size:12px;font-weight:700">Edit ›</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Trading Bots','bots')"><b>🤖</b><div style="font-size:11px;margin-top:4px">Bots</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="goMain('rwa')"><b>📈</b><div style="font-size:11px;margin-top:4px">AI Stocks</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('Referral Program','ref')"><b>🎁</b><div style="font-size:11px;margin-top:4px">Referral</div></div>
      <div class="card" style="padding:10px 4px;margin:0;text-align:center;cursor:pointer" onclick="openSub('APEX Care Foundation','care')"><svg width="16" height="16" viewBox="0 0 24 24" fill="#f43f5e"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg><div style="font-size:11px;margin-top:2px">APEX Care</div></div>
    </div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between" onclick="openSub('About APEX DIGITAL','about')"><span>About APEX DIGITAL (USA)</span><span>›</span></div>
    <div class="card" style="padding:13px;cursor:pointer;display:flex;justify-content:space-between" onclick="openSub('Terms & Privacy Policy','terms')"><span>Terms of Service & Privacy Policy</span><span>›</span></div>
    <button class="card" style="width:100%;padding:13px;color:var(--red);font-weight:700;text-align:center;cursor:pointer" onclick="ST.logged=false;save();closeSub();document.getElementById('auth-gate').classList.remove('hide')">Sign Out</button>`;
  document.getElementById('drw').classList.add('on');
}

function openSub(title, type) {
  document.getElementById('dtitle').innerText = title;
  const b = document.getElementById('dbody');
  if (type === 'editprof') b.innerHTML = `<div class="card"><div style="font-size:12px;color:var(--text-2);margin-bottom:8px">Upload Profile Avatar</div><input type="file" accept="image/*" onchange="upAvatar(this)" style="margin-bottom:14px;font-size:12px"/><div class="ibox"><div class="ibox-lbl"><span>Display Nickname</span></div><input id="edit-nick" value="${ST.name}"/></div><button class="btn-primary" style="width:100%" onclick="ST.name=document.getElementById('edit-nick').value||ST.name;save();sync();openUserCenter();msg('Profile Updated')">Save Changes</button></div>`;
  else if (type === 'dep' || type === 'wd') {
    const coins = Object.keys(NET_MAP);
    b.innerHTML = `<div class="ibox"><div class="ibox-lbl"><span>Select Asset</span></div><select id="sel-coin" onchange="updNet('${type}')">${coins.map(c=>`<option value="${c}">${c}</option>`).join('')}</select></div><div class="ibox"><div class="ibox-lbl"><span>Blockchain Network</span></div><select id="sel-net" onchange="updAddr('${type}')"></select></div><div id="net-box"></div>`;
    setTimeout(() => updNet(type), 10);
  } else if (type === 'conv' || type === 'w3swap') b.innerHTML = `<div class="card"><div class="ibox"><div class="ibox-lbl"><span>From USDT (Avail: ${ST.usdt.toFixed(2)})</span></div><input type="number" id="ca" placeholder="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('ca').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.btc+=v/COINS[0].pr;ST.tx.unshift({t:'Convert USDT→BTC',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Swapped to BTC')}else msg('Invalid Amount')">Confirm Swap</button></div>`;
  else if (type === 'bots') b.innerHTML = `<div class="card"><b>Spot Grid Bot · BTC/USDT</b><div style="font-size:11.5px;color:var(--green);margin:4px 0 8px">Est. APY +36.5% · 24/7 Automated Range</div><div class="ibox"><input type="number" id="bota" value="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('bota').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.bots+=v;ST.tx.unshift({t:'Start Spot Grid Bot',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Grid Bot Running')}else msg('Insufficient USDT')">Create & Run Bot</button></div>`;
  else if (type === 'aistock' || type === 'fund') b.innerHTML = `<div class="card"><b>Allocate USDT Capital</b><div class="ibox" style="margin-top:8px"><input type="number" id="fa" value="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('fa').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.earn+=v;ST.tx.unshift({t:'Allocate Strategy/Fund',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Allocation Confirmed')}else msg('Insufficient USDT')">Confirm Allocation</button></div>`;
  else if (type === 'ref') b.innerHTML = `<div class="card"><div style="font-size:12px;color:var(--text-2)">Your Referral Code (40% Commission)</div><div style="font-size:22px;font-weight:800;color:var(--accent);margin:8px 0">APEX8847</div><button class="btn-primary" style="width:100%" onclick="copyTxt('APEX8847')">Copy Referral Code</button></div>`;
  else if (type === 'care') b.innerHTML = `<div class="card"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><svg width="22" height="22" viewBox="0 0 24 24" fill="#f43f5e"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg><b>APEX Care Philanthropy Foundation</b></div><p style="font-size:12px;color:var(--text-2);line-height:1.6">Dedicated to global financial literacy, open-source blockchain security grants, and transparent on-chain humanitarian relief.</p></div>`;
  else if (type === 'about') b.innerHTML = `<div class="card"><b>APEX Digital Holdings Inc.</b><p style="font-size:12px;color:var(--text-2);line-height:1.6;margin-top:6px">Registered in Delaware, USA · FinCEN MSB Registered.<br><b>Headquarters:</b> 100 Wall Street, Suite 2200, New York, NY 10005, United States.<br><b>Proof of Reserves:</b> 100% 1:1 Merkle-Tree Audited Custody.</p></div>`;
  else if (type === 'terms') b.innerHTML = `<div class="card"><b>Terms of Service & Privacy Policy</b><p style="font-size:11.5px;color:var(--text-2);line-height:1.6;margin-top:6px">Governed by the laws of the State of New York, USA. Digital assets and tokenized RWA equities involve market volatility. Users must comply with applicable AML/KYC regulations.</p></div>`;
  else if (type === 'his') b.innerHTML = ST.tx.map(r => `<div class="card" style="display:flex;justify-content:space-between"><div><b style="font-size:12.5px">${r.t}</b><div style="font-size:10.5px;color:var(--text-3)">${r.tm}</div></div><b class="${r.a.startsWith('+')?'up-txt':'dn-txt'}">${r.a}</b></div>`).join('');
  document.getElementById('drw').classList.add('on');
}

function upAvatar(inp) { if (!inp.files || !inp.files[0]) return; const r = new FileReader(); r.onload = e => { ST.avatar = e.target.result; save(); sync(); openUserCenter(); msg('Avatar Updated'); }; r.readAsDataURL(inp.files[0]); }
function updNet(type) { const c = document.getElementById('sel-coin').value; document.getElementById('sel-net').innerHTML = NET_MAP[c].map((n, i) => `<option value="${i}">${n.net}</option>`).join(''); updAddr(type); }
function updAddr(type) {
  const c = document.getElementById('sel-coin').value, idx = +document.getElementById('sel-net').value, item = NET_MAP[c][idx];
  document.getElementById('net-box').innerHTML = type === 'dep'
    ? `<div class="card"><div style="font-size:11px;color:var(--text-3)">Deposit Address (${item.net})</div><div style="word-break:break-all;margin:8px 0;font-weight:700;color:var(--accent)">${item.addr}</div><button class="btn-primary" style="width:100%" onclick="ST.usdt+=5000;ST.tx.unshift({t:'Deposit ${c}',a:'+5,000.00 USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('+5,000 USDT Credited')">Simulate +5,000 USDT Deposit</button></div>`
    : `<div class="ibox"><div class="ibox-lbl"><span>Destination Address</span></div><input placeholder="Paste ${c} address"/></div><div class="ibox"><div class="ibox-lbl"><span>Amount</span><span>Fee: ${item.fee}</span></div><input type="number" id="wda" placeholder="100"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('wda').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.tx.unshift({t:'Withdraw ${c}',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Withdrawal Submitted')}else msg('Invalid Amount')">Confirm Withdraw</button>`;
}
function closeSub() { document.getElementById('drw').classList.remove('on'); }
function setCat(c, b) { cat = c; document.querySelectorAll('#v-markets .stab').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function setSort(s, b) { srt = s; document.querySelectorAll('#v-markets .sbtn').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function renderM() {
  const q = (document.getElementById('q').value || '').toLowerCase();
  const row = c => `<div class="mkt-row" onclick="goTrade('${c.s}')"><div style="display:flex;align-items:center;gap:9px">${coinIconSVG(c.s,c.bg)}<div><div style="font-weight:700;font-size:13.5px">${c.s}/USDT</div><div style="font-size:11px;color:var(--text-3)">Vol ${c.vol}</div></div></div><div style="text-align:right;font-weight:700;font-size:13.5px">${c.pr.toLocaleString('en-US',{minimumFractionDigits:c.dec,maximumFractionDigits:c.dec})}</div><div style="text-align:right"><span class="chg-pill ${c.chg>=0?'up':'dn'}">${c.chg>=0?'+':''}${c.chg.toFixed(2)}%</span></div></div>`;
  document.getElementById('hot-list').innerHTML = COINS.slice(0, 5).map(row).join('');
  let l = COINS.filter(c => c.s.toLowerCase().includes(q));
  if (cat === 'FAV') l = l.filter(c => c.fav); else if (cat !== 'SPOT') l = l.filter(c => c.cat === cat);
  if (srt === 'UP') l = [...l].sort((a, b) => b.chg - a.chg);
  document.getElementById('m-list').innerHTML = l.map(row).join('');
  document.getElementById('rwa-stock-list').innerHTML = COINS.filter(c => c.cat === 'RWA').map(row).join('');
  document.getElementById('w3-token-list').innerHTML = COINS.slice(0, 4).map(row).join('');
}
function goTrade(s) {
  cur = COINS.find(c => c.s === s) || COINS[0];
  document.getElementById('tb').outerHTML = coinIconSVG(cur.s, cur.bg).replace('class="coin-svg"', 'class="coin-svg" id="tb"');
  document.getElementById('tp').innerText = cur.s + '/USDT';
  const pFmt = cur.pr.toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec });
  document.getElementById('tpr').innerText = pFmt; document.getElementById('mid').innerText = pFmt;
  document.getElementById('ip').value = cur.pr.toFixed(cur.dec); document.getElementById('is').innerText = cur.s;
  updBtn(); ob(); drawKline(); goMain('trade');
}
function setTMode(m, b) { document.querySelectorAll('#v-trade .stab').forEach(e => e.classList.remove('on')); b.classList.add('on'); document.getElementById('tm').innerText = m; }
function setSide(s) { side = s; document.getElementById('sb').style.background = s==='buy'?'var(--green)':'none'; document.getElementById('ss').style.background = s==='sell'?'var(--red)':'none'; document.getElementById('subbtn').style.background = s==='buy'?'var(--green)':'var(--red)'; updBtn(); }
function updBtn() { const d = I18N[document.getElementById('langSel').value] || I18N.en; document.getElementById('subbtn').innerText = (side==='buy'?d.buy:d.sell) + ' ' + cur.s; }
function fillPct(p) { document.getElementById('ia').value = ((ST.usdt * p) / (+document.getElementById('ip').value || cur.pr)).toFixed(4); }
function order() {
  const p = +document.getElementById('ip').value, a = +document.getElementById('ia').value;
  if (!a || a <= 0) return msg('Enter amount'); if (side==='buy' && p*a > ST.usdt) return msg('Insufficient USDT');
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
    lastCandles.push({ o: (cur.pr*(1+(65-o)*.0005)).toFixed(cur.dec), c: (cur.pr*(1+(65-c)*.0005)).toFixed(cur.dec) });
    bars += `<line x1="${x+4}" y1="${Math.max(8,y-6)}" x2="${x+4}" y2="${Math.min(105,y+h+6)}" stroke="${col}" stroke-width="1.2"/><rect x="${x}" y="${y}" width="8" height="${h}" fill="${col}" rx="1"/>`;
    ma5 += `${i===0?'':'L '}${x+4} ${(y+3).toFixed(1)} `; ma10 += `${i===0?'':'L '}${x+4} ${(y+9).toFixed(1)} `;
  }
  document.getElementById('svg').innerHTML = `${bars}<path d="${ma5}" fill="none" stroke="#f59e0b" stroke-width="1.3"/><path d="${ma10}" fill="none" stroke="#38bdf8" stroke-width="1.3"/>`;
}
function inspectCandle(e) { const idx = Math.min(23, Math.max(0, Math.floor((e.offsetX / e.target.clientWidth) * 24))); if (lastCandles[idx]) document.getElementById('ohlc-bar').innerHTML = `<span>O:<b>${lastCandles[idx].o}</b></span> <span>C:<b style="color:var(--green)">${lastCandles[idx].c}</b></span>`; }
function toggleEye() { hideBal = !hideBal; document.getElementById('eye-btn').innerText = hideBal ? '👁️ Show' : '👁️ Hide'; sync(); }
function sync() {
  const tot = ST.usdt + ST.earn + ST.bots + ST.btc * COINS[0].pr;
  const f = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById('home-bal').innerText = hideBal ? '******' : '$' + f(tot);
  document.getElementById('ptot').innerText = hideBal ? '******' : '$' + f(tot);
  document.getElementById('psp').innerText = f(ST.usdt); document.getElementById('prw').innerText = f(ST.earn); document.getElementById('pbot').innerText = f(ST.bots);
  document.getElementById('av').innerText = f(ST.usdt) + ' USDT'; document.getElementById('wu').innerText = f(ST.usdt); document.getElementById('wb').innerText = ST.btc.toFixed(4);
  document.getElementById('top-avatar').innerHTML = ST.avatar ? `<img src="${ST.avatar}"/>` : ST.name[0].toUpperCase();
}
function copyTxt(t) { navigator.clipboard?.writeText(t); msg('Copied: ' + t); }
function msg(m) { const t = document.getElementById('toast'); t.innerText = m; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 1800); }
async function liveTick() {
  try {
    const r = await fetch('https://coingecko.com');
    const j = await r.json();
    COINS.forEach(c => { if (j[c.id]) { c.pr = j[c.id].usd; c.chg = j[c.id].usd_24h_change || c.chg; } });
  } catch (e) { COINS.forEach(c => { c.pr = +(c.pr * (1 + (Math.random() - 0.495) * 0.001)).toFixed(c.dec); }); }
  renderM(); sync(); ob();
}
if (ST.logged) document.getElementById('auth-gate').classList.add('hide');
renderM(); sync(); showOrd('open'); ob(); drawKline(); liveTick(); setInterval(liveTick, 6000);
