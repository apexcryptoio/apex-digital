const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'YOUR_ANON_KEY';

const I18N = {
  en: { auth_title:'Institutional Digital Asset & RWA Portal', auth_sub:'U.S. FinCEN MSB Registered · Multi-Chain Custody', sign_in:'Sign In', register:'Create Account', reset_pw:'Reset Password', email_lbl:'Email / Account', pw_lbl:'Password', forgot_q:'Forgot?', code_lbl:'Email Code', send_code:'Send Code', new_pw:'New Password', confirm_reset:'Confirm Reset Password', mode_ex:'Exchange', mode_w3:'Web3 Wallet', ov:'Overview', no:'News & Whale', vp:'Rewards & VIP', est_tot:'Est. Total Value (USD)', dep:'Deposit', wd:'Withdraw', conv:'Convert', bots:'Bots', hot:'Hot Markets', view_all:'All 100 Pairs ›', tab_spot:'Spot', tab_fut:'Perpetual', tab_fav:'Favorites', buy:'Buy', sell:'Sell', avail:'Avail', nh:'Home', nm:'Markets', nt:'Trade', nr:'Wealth & AI', np:'Assets', pick_img:'Choose Photo from Album', save_btn:'Save Changes', w_wal:'Wallet', w_swp:'Swap', w_dap:'DApps', w_nft:'NFTs', w_his:'Activity' },
  'zh-TW': { auth_title:'機構級數字資產與 RWA 門戶', auth_sub:'美國 FinCEN MSB 註冊 · 多鏈託管', sign_in:'登入', register:'註冊賬戶', reset_pw:'重置密碼', email_lbl:'郵箱 / 賬號', pw_lbl:'密碼', forgot_q:'忘記密碼？', code_lbl:'郵箱驗證碼', send_code:'發送驗證碼', new_pw:'新密碼', confirm_reset:'確認重置密碼', mode_ex:'交易所', mode_w3:'Web3 錢包', ov:'總覽', no:'快訊與巨鯨', vp:'福利與 VIP', est_tot:'總資產估值 (USD)', dep:'充幣', wd:'提現', conv:'閃兌', bots:'交易機器人', hot:'熱門行情', view_all:'全部 100 幣種 ›', tab_spot:'現貨', tab_fut:'永續合約', tab_fav:'自選', buy:'買入', sell:'賣出', avail:'可用', nh:'首頁', nm:'市場', nt:'交易', nr:'財富與 AI', np:'資產', pick_img:'從相冊選擇頭像照片', save_btn:'保存修改', w_wal:'錢包', w_swp:'閃兌', w_dap:'生態應用', w_nft:'NFT藏品', w_his:'鏈上記錄' },
  'zh-CN': { auth_title:'机构级数字资产与 RWA 门户', auth_sub:'美国 FinCEN MSB 注册 · 多链托管', sign_in:'登录', register:'注册账户', reset_pw:'重置密码', email_lbl:'邮箱 / 账号', pw_lbl:'密码', forgot_q:'忘记密码？', code_lbl:'邮箱验证码', send_code:'发送验证码', new_pw:'新密码', confirm_reset:'确认重置密码', mode_ex:'交易所', mode_w3:'Web3 钱包', ov:'总览', no:'快讯与巨鲸', vp:'福利与 VIP', est_tot:'总资产估值 (USD)', dep:'充币', wd:'提现', conv:'闪兑', bots:'交易机器人', hot:'热门行情', view_all:'全部 100 币种 ›', tab_spot:'现货', tab_fut:'永续合约', tab_fav:'自选', buy:'买入', sell:'卖出', avail:'可用', nh:'首页', nm:'市场', nt:'交易', nr:'财富与 AI', np:'资产', pick_img:'从相册选择头像照片', save_btn:'保存修改', w_wal:'钱包', w_swp:'闪兑', w_dap:'生态应用', w_nft:'NFT藏品', w_his:'链上记录' },
  ja: { auth_title:'機関投資家向けデジタル資産ポータル', auth_sub:'米国FinCEN MSB登録済み', sign_in:'ログイン', register:'新規登録', reset_pw:'パスワード再設定', email_lbl:'メールアドレス', pw_lbl:'パスワード', forgot_q:'忘れた場合', code_lbl:'認証コード', send_code:'コード送信', new_pw:'新しいパスワード', confirm_reset:'再設定を確定', mode_ex:'取引所', mode_w3:'Web3ウォレット', ov:'概要', no:'ニュース', vp:'特典・VIP', est_tot:'総資産評価額 (USD)', dep:'入金', wd:'出金', conv:'両替', bots:'ボット', hot:'注目銘柄', view_all:'全100銘柄 ›', tab_spot:'現物', tab_fut:'無期限先物', tab_fav:'お気に入り', buy:'買い', sell:'売り', avail:'利用可能', nh:'ホーム', nm:'市場', nt:'取引', nr:'資産運用', np:'資産', pick_img:'アルバムから写真を選択', save_btn:'変更を保存', w_wal:'ウォレット', w_swp:'スワップ', w_dap:'DApps', w_nft:'NFT', w_his:'履歴' },
  ko: { auth_title:'기관급 디지털 자산 포털', auth_sub:'미국 FinCEN MSB 등록', sign_in:'로그인', register:'회원가입', reset_pw:'비밀번호 재설정', email_lbl:'이메일', pw_lbl:'비밀번호', forgot_q:'찾기', code_lbl:'인증 코드', send_code:'전송', new_pw:'새 비밀번호', confirm_reset:'확인', mode_ex:'거래소', mode_w3:'Web3 지갑', ov:'개요', no:'뉴스·고래', vp:'리워드·VIP', est_tot:'총 보유 자산 (USD)', dep:'입금', wd:'출금', conv:'변환', bots:'거래 봇', hot:'인기 마켓', view_all:'전체 100개 ›', tab_spot:'현물', tab_fut:'선물', tab_fav:'즐겨찾기', buy:'매수', sell:'매도', avail:'가용', nh:'홈', nm:'마켓', nt:'거래', nr:'자산운용', np:'자산', pick_img:'앨범에서 사진 선택', save_btn:'저장', w_wal:'지갑', w_swp:'스왑', w_dap:'DApps', w_nft:'NFT', w_his:'기록' },
  vi: { auth_title:'Cổng Tài Sản Số & RWA Tổ Chức', auth_sub:'Đăng ký FinCEN Hoa Kỳ', sign_in:'Đăng nhập', register:'Tạo tài khoản', reset_pw:'Đặt lại mật khẩu', email_lbl:'Email', pw_lbl:'Mật khẩu', forgot_q:'Quên?', code_lbl:'Mã xác minh', send_code:'Gửi mã', new_pw:'Mật khẩu mới', confirm_reset:'Xác nhận', mode_ex:'Sàn giao dịch', mode_w3:'Ví Web3', ov:'Tổng quan', no:'Tin tức', vp:'Ưu đãi & VIP', est_tot:'Tổng giá trị (USD)', dep:'Nạp tiền', wd:'Rút tiền', conv:'Chuyển đổi', bots:'Bot', hot:'Thị trường hot', view_all:'Tất cả 100 cặp ›', tab_spot:'Giao ngay', tab_fut:'Hợp đồng', tab_fav:'Yêu thích', buy:'Mua', sell:'Bán', avail:'Khả dụng', nh:'Trang chủ', nm:'Thị trường', nt:'Giao dịch', nr:'Đầu tư & AI', np:'Tài sản', pick_img:'Chọn ảnh từ thư viện', save_btn:'Lưu thay đổi', w_wal:'Ví', w_swp:'Hoán đổi', w_dap:'DApps', w_nft:'NFT', w_his:'Lịch sử' },
  th: { auth_title:'พอร์ทัลสินทรัพย์ดิจิทัลระดับสถาบัน', auth_sub:'จดทะเบียน FinCEN สหรัฐฯ', sign_in:'เข้าสู่ระบบ', register:'สมัครสมาชิก', reset_pw:'รีเซ็ตรหัสผ่าน', email_lbl:'อีเมล', pw_lbl:'รหัสผ่าน', forgot_q:'ลืม?', code_lbl:'รหัสยืนยัน', send_code:'ส่งรหัส', new_pw:'รหัสผ่านใหม่', confirm_reset:'ยืนยัน', mode_ex:'กระดานเทรด', mode_w3:'กระเป๋า Web3', ov:'ภาพรวม', no:'ข่าวสาร', vp:'รางวัล & VIP', est_tot:'มูลค่ารวม (USD)', dep:'ฝากเงิน', wd:'ถอนเงิน', conv:'แลกเปลี่ยน', bots:'บอท', hot:'ตลาดยอดนิยม', view_all:'ทั้งหมด 100 คู่ ›', tab_spot:'สปอต', tab_fut:'ฟิวเจอร์ส', tab_fav:'โปรด', buy:'ซื้อ', sell:'ขาย', avail:'ที่ใช้ได้', nh:'หน้าแรก', nm:'ตลาด', nt:'เทรด', nr:'การลงทุน & AI', np:'สินทรัพย์', pick_img:'เลือกรูปภาพจากอัลบั้ม', save_btn:'บันทึกการเปลี่ยนแปลง', w_wal:'กระเป๋า', w_swp:'สวอป', w_dap:'DApps', w_nft:'NFT', w_his:'ประวัติ' },
  id: { auth_title:'Portal Aset Digital Institusional', auth_sub:'Terdaftar FinCEN AS', sign_in:'Masuk', register:'Buat Akun', reset_pw:'Atur Ulang Sandi', email_lbl:'Email', pw_lbl:'Kata Sandi', forgot_q:'Lupa?', code_lbl:'Kode', send_code:'Kirim', new_pw:'Sandi Baru', confirm_reset:'Konfirmasi', mode_ex:'Bursa', mode_w3:'Dompet Web3', ov:'Ringkasan', no:'Berita', vp:'Hadiah & VIP', est_tot:'Total Aset (USD)', dep:'Setor', wd:'Tarik', conv:'Konversi', bots:'Bot', hot:'Pasar Populer', view_all:'Semua 100 ›', tab_spot:'Spot', tab_fut:'Perpetual', tab_fav:'Favorit', buy:'Beli', sell:'Jual', avail:'Tersedia', nh:'Beranda', nm:'Pasar', nt:'Trading', nr:'Investasi & AI', np:'Aset', pick_img:'Pilih Foto dari Galeri', save_btn:'Simpan Perubahan', w_wal:'Dompet', w_swp:'Swap', w_dap:'DApps', w_nft:'NFT', w_his:'Riwayat' },
  es: { auth_title:'Portal Institucional de Activos Digitales', auth_sub:'Registrado en FinCEN EE. UU.', sign_in:'Iniciar Sesión', register:'Crear Cuenta', reset_pw:'Restablecer', email_lbl:'Correo', pw_lbl:'Contraseña', forgot_q:'¿Olvidó?', code_lbl:'Código', send_code:'Enviar', new_pw:'Nueva Contraseña', confirm_reset:'Confirmar', mode_ex:'Exchange', mode_w3:'Billetera Web3', ov:'Resumen', no:'Noticias', vp:'Premios & VIP', est_tot:'Valor Total Est. (USD)', dep:'Depositar', wd:'Retirar', conv:'Convertir', bots:'Bots', hot:'Mercados Top', view_all:'Los 100 Pares ›', tab_spot:'Spot', tab_fut:'Perpetuos', tab_fav:'Favoritos', buy:'Comprar', sell:'Vender', avail:'Disp.', nh:'Inicio', nm:'Mercados', nt:'Operar', nr:'Riqueza & AI', np:'Activos', pick_img:'Elegir Foto del Álbum', save_btn:'Guardar Cambios', w_wal:'Billetera', w_swp:'Swap', w_dap:'DApps', w_nft:'NFTs', w_his:'Actividad' },
  ru: { auth_title:'Институциональный портал цифровых активов', auth_sub:'Регистрация FinCEN США', sign_in:'Войти', register:'Регистрация', reset_pw:'Сброс пароля', email_lbl:'Email', pw_lbl:'Пароль', forgot_q:'Забыли?', code_lbl:'Код', send_code:'Отправить', new_pw:'Новый пароль', confirm_reset:'Подтвердить', mode_ex:'Биржа', mode_w3:'Web3 Кошелек', ov:'Обзор', no:'Новости', vp:'Бонусы и VIP', est_tot:'Общая стоимость (USD)', dep:'Депозит', wd:'Вывод', conv:'Обмен', bots:'Боты', hot:'Популярное', view_all:'Все 100 пар ›', tab_spot:'Спот', tab_fut:'Фьючерсы', tab_fav:'Избранное', buy:'Купить', sell:'Продать', avail:'Доступно', nh:'Главная', nm:'Рынки', nt:'Торговля', nr:'Капитал и AI', np:'Активы', pick_img:'Выбрать фото из галереи', save_btn:'Сохранить', w_wal:'Кошелек', w_swp:'Обмен', w_dap:'DApps', w_nft:'NFT', w_his:'История' },
  ar: { auth_title:'البوابة المؤسسية للأصول الرقمية', auth_sub:'مسجل لدى FinCEN الأمريكية', sign_in:'تسجيل الدخول', register:'إنشاء حساب', reset_pw:'إعادة تعيين', email_lbl:'البريد', pw_lbl:'كلمة المرور', forgot_q:'نسيت؟', code_lbl:'الرمز', send_code:'إرسال', new_pw:'كلمة المرور الجديدة', confirm_reset:'تأكيد', mode_ex:'المنصة', mode_w3:'محفظة Web3', ov:'نظرة عامة', no:'الأخبار', vp:'المكافآت و VIP', est_tot:'إجمالي القيمة (USD)', dep:'إيداع', wd:'سحب', conv:'تحويل', bots:'روبوتات', hot:'الأسواق', view_all:'جميع 100 زوج ›', tab_spot:'فوري', tab_fut:'عقود', tab_fav:'المفضلة', buy:'شراء', sell:'بيع', avail:'متاح', nh:'الرئيسية', nm:'الأسواق', nt:'تداول', nr:'الثروة والذكاء', np:'الأصول', pick_img:'اختر صورة من الألبوم', save_btn:'حفظ التغييرات', w_wal:'المحفظة', w_swp:'مبادلة', w_dap:'تطبيقات', w_nft:'NFT', w_his:'النشاط' }
};

function coinIconSVG(sym, bg) {
  if (sym === 'BTC') return `<div class="coin-svg" style="background:#f7931a"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M15.4 10.6c.4-1.3-.8-2-2.2-2.5l.4-1.8-1.1-.3-.4 1.7c-.3-.1-.6-.1-.9-.2l.4-1.7-1.1-.3-.4 1.8c-.2-.1-.5-.1-.7-.2l-1.5-.4-.3 1.2s.8.2.8.2c.4.1.5.4.5.6l-.5 2.1c.1 0 .1 0 .2.1l-.2-.1-.7 2.9c-.1.2-.2.4-.6.3 0 0-.8-.2-.8-.2l-.5 1.3 1.4.4c.3.1.5.1.8.2l-.4 1.8 1.1.3.4-1.8c.3.1.6.2.9.2l-.4 1.8 1.1.3.4-1.8c1.9.4 3.3.2 3.9-1.5.5-1.4 0-2.2-1-2.7.7-.2 1.3-.7 1.4-1.7zm-2.5 3.5c-.3 1.4-2.7.6-3.4.5l.6-2.4c.7.2 3.2.5 2.8 1.9zm.4-3.5c-.3 1.3-2.3.6-2.9.5l.5-2.2c.6.2 2.7.4 2.4 1.7z"/></svg></div>`;
  if (sym === 'ETH') return `<div class="coin-svg" style="background:#627eea"><svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><polygon points="12 2 5.5 12.2 12 16 18.5 12.2 12 2"/><polygon points="12 17.5 5.5 13.7 12 22 18.5 13.7 12 17.5" opacity="0.8"/></svg></div>`;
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

let ST = JSON.parse(localStorage.getItem('APEX_FINAL_V3') || 'null') || {
  logged: false, email: 'alex.trader@apexdigital.us', name: 'Alex Trader', avatar: '',
  usdt: 10000, btc: 0, earn: 0, bots: 0, copy: 0, launch: 0, ords: [],
  tx: [{ t: 'Deposit · USDT (TRC20)', a: '+10,000.00 USDT', tm: '2026-12-03 00:00' }]
};
let cur = COINS[0], cat = 'SPOT', srt = 'ALL', side = 'buy', mode = 'exchange', hideBal = false, curTF = 1, showBoll = false, lastCandles = [];

function t(k) { const d = I18N[document.getElementById('langSel').value] || I18N.en; return d[k] || I18N.en[k] || k; }
function save() { localStorage.setItem('APEX_FINAL_V3', JSON.stringify(ST)); syncCloud(); }
async function syncCloud() {
  if (!SUPABASE_KEY || SUPABASE_KEY === 'YOUR_ANON_KEY') return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/users_profile`, {
      method: 'POST', headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' },
      body: JSON.stringify({ email: ST.email, nickname: ST.name, usdt: ST.usdt, btc: ST.btc, earn: ST.earn + ST.copy + ST.launch, bots: ST.bots, updated_at: new Date().toISOString() })
    });
  } catch (e) {}
}
function setLang(l) {
  document.getElementById('langSel').value = l; document.getElementById('authLangSel').value = l;
  document.querySelectorAll('[data-k]').forEach(el => { el.innerText = t(el.dataset.k); });
  document.getElementById('cur-mode-txt').innerText = mode === 'exchange' ? t('mode_ex') : t('mode_w3');
  updBtn();
}
function switchAuthTab(tb) { ['login','reg','reset'].forEach(k => { document.getElementById('atab-'+k).classList.toggle('on', k===tb); document.getElementById('auth-form-'+k).style.display = k===tb?'block':'none'; }); }
function sendCode(id) { document.getElementById(id).value = '849201'; msg('Verification Code Sent: 849201'); }
function doLogin() { const e = document.getElementById('l-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; save(); document.getElementById('auth-gate').classList.add('hide'); msg('Welcome to APEX DIGITAL'); }
function doRegister() { const e = document.getElementById('r-email').value.trim(); if (!e) return msg('Enter email'); ST.logged = true; ST.email = e; ST.name = e.split('@')[0]; save(); document.getElementById('auth-gate').classList.add('hide'); sync(); msg('Account Created'); }
function doResetPw() { msg('Password Reset Successful'); switchAuthTab('login'); }
function goMain(v) { closeSub(); document.querySelectorAll('.view, .nbtn').forEach(el => el.classList.remove('on')); document.getElementById('v-'+v).classList.add('on'); document.getElementById('n-'+v).classList.add('on'); }
function goPanel(v, p, btn) { const el = document.getElementById('v-'+v); el.querySelectorAll('.stab, .panel').forEach(e => e.classList.remove('on')); btn.classList.add('on'); document.getElementById(v+'-'+p).classList.add('on'); }
function openModeSheet() { document.getElementById('mode-sheet').classList.add('on'); }
function closeModeSheet() { document.getElementById('mode-sheet').classList.remove('on'); }

function switchMode(m) {
  mode = m; closeModeSheet();
  document.getElementById('opt-ex').classList.toggle('active', m==='exchange');
  document.getElementById('opt-w3').classList.toggle('active', m==='web3');
  document.getElementById('cur-mode-txt').innerText = m==='exchange' ? t('mode_ex') : t('mode_w3');
  const nav = document.querySelector('.bottom-nav');
  if (m === 'web3') {
    document.querySelector('.topbar').style.borderBottomColor = 'rgba(16,185,129,0.35)';
    document.getElementById('assets-ex-mode').style.display = 'none';
    document.getElementById('assets-web3-mode').style.display = 'block';
    nav.innerHTML = `
      <button class="nbtn on" onclick="w3Tab('wal',this)"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="16" cy="12" r="2"/></svg><span style="color:#10b981">${t('w_wal')}</span></button>
function w3Tab(t, btn) { document.querySelectorAll('.bottom-nav .nbtn').forEach(e => e.classList.remove('on')); btn.classList.add('on'); closeSub(); }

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
  if (type === 'editprof') {
    b.innerHTML = `<div class="card"><input type="file" id="hid-file" accept="image/*" style="display:none" onchange="upAvatar(this)"/><button class="card" style="width:100%;padding:11px;text-align:center;border:1px dashed var(--accent);color:var(--accent);font-weight:700;cursor:pointer;margin-bottom:14px" onclick="document.getElementById('hid-file').click()">📷 ${t('pick_img')}</button><div class="ibox"><div class="ibox-lbl"><span>Display Nickname</span></div><input id="edit-nick" value="${ST.name}"/></div><button class="btn-primary" style="width:100%" onclick="ST.name=document.getElementById('edit-nick').value||ST.name;save();sync();openUserCenter();msg('Profile Updated')">${t('save_btn')}</button></div>`;
  } else if (type === 'dep' || type === 'wd') {
    const coins = Object.keys(NET_MAP);
    b.innerHTML = `<div class="ibox"><div class="ibox-lbl"><span>Select Asset</span></div><select id="sel-coin" onchange="updNet('${type}')">${coins.map(c=>`<option value="${c}">${c}</option>`).join('')}</select></div><div class="ibox"><div class="ibox-lbl"><span>Blockchain Network</span></div><select id="sel-net" onchange="updAddr('${type}')"></select></div><div id="net-box"></div>`;
    setTimeout(() => updNet(type), 10);
  } else if (type === 'launch') {
    b.innerHTML = `<div class="card" style="border-color:rgba(56,189,248,.35)"><b>🚀 NEXUS AI Network (NEX) · Token Launchpad</b><div style="font-size:11.5px;color:var(--green);margin:5px 0">Price: 1 NEX = 0.08 USDT · Pool: 2,500,000 USDT</div><div class="ibox"><input type="number" id="lna" value="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('lna').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.launch+=v;ST.tx.unshift({t:'Launchpad · NEX',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Subscribed NEX Launchpad')}else msg('Insufficient USDT')">Commit USDT</button></div>`;
  } else if (type === 'copy') {
    b.innerHTML = `<div class="card"><div style="display:flex;justify-content:space-between"><b>🏆 AlphaQuant Master</b><span class="chg-pill up" style="min-width:auto;padding:2px 8px">+184.6% 30D</span></div><div style="font-size:11px;color:var(--text-3);margin:6px 0">Win Rate: 82.4% · AUM: $4.8M</div><div class="ibox"><input type="number" id="cpa" value="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('cpa').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.copy+=v;ST.tx.unshift({t:'Copy Trade · AlphaQuant',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Copy Trading Active')}else msg('Insufficient USDT')">Copy Trader</button></div>`;
  } else if (type === 'earn') {
    b.innerHTML = `<div class="card"><div style="display:flex;justify-content:space-between"><b>💎 USDT Flexible Institutional Earn</b><span class="chg-pill up" style="min-width:auto;padding:2px 8px">6.80% APY</span></div><div class="ibox" style="margin-top:8px"><input type="number" id="era" value="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('era').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.earn+=v;ST.tx.unshift({t:'Simple Earn · USDT',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Staked in Simple Earn')}else msg('Insufficient USDT')">Subscribe Earn</button></div>`;
  } else if (type === 'box') {
    b.innerHTML = `<div class="card" style="text-align:center"><b>🎁 Institutional Welcome Mystery Box</b><p style="font-size:12px;color:var(--text-2);margin:8px 0 12px">Claim up to 100 USDT trading rebate bonus.</p><button class="btn-primary" style="width:100%" onclick="ST.usdt+=25;ST.tx.unshift({t:'Mystery Box Reward',a:'+25.00 USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('+25.00 USDT Reward Claimed')">Open Mystery Box</button></div>`;
  } else if (type === 'conv' || type === 'w3swap') {
    b.innerHTML = `<div class="card"><div class="ibox"><div class="ibox-lbl"><span>From USDT (Avail: ${ST.usdt.toFixed(2)})</span></div><input type="number" id="ca" placeholder="1000"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('ca').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.btc+=v/COINS[0].pr;ST.tx.unshift({t:'Swap USDT→BTC',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Swapped to BTC')}else msg('Invalid Amount')">Confirm Swap</button></div>`;
  } else if (type === 'dapps') {
    b.innerHTML = `<div class="card"><b>Uniswap V3 · Multi-Chain DEX</b><div style="font-size:11.5px;color:var(--text-2);margin-top:4px">Connected via APEX Self-Custody Wallet</div></div><div class="card"><b>Aave V3 · Institutional Lending</b><div style="font-size:11.5px;color:var(--text-2);margin-top:4px">Supply USDC / ETH for on-chain yield</div></div>`;
  } else if (type === 'nfts') {
    b.innerHTML = `<div class="card" style="text-align:center;padding:24px"><div style="font-size:14px;font-weight:700">APEX Genesis Institutional Pass #0842</div><div style="font-size:11.5px;color:var(--accent);margin-top:6px">Ethereum Mainnet · Verified Custody</div></div>`;
  } else if (type === 'bots') {
    b.innerHTML = `<div class="card"><b>Spot Grid Bot · BTC/USDT</b><div style="font-size:11.5px;color:var(--green);margin:4px 0 8px">Est. APY +36.5% · 24/7 Automated Range</div><div class="ibox"><input type="number" id="bota" value="500"/></div><button class="btn-primary" style="width:100%" onclick="let v=+document.getElementById('bota').value;if(v>0&&v<=ST.usdt){ST.usdt-=v;ST.bots+=v;ST.tx.unshift({t:'Start Spot Grid Bot',a:'-'+v+' USDT',tm:new Date().toLocaleTimeString()});save();sync();closeSub();msg('Grid Bot Running')}else msg('Insufficient USDT')">Create & Run Bot</button></div>`;
function w3Tab(t, btn) { document.querySelectorAll('.bottom-nav .nbtn').forEach(e => e.classList.remove('on')); btn.classList.add('on'); closeSub(); }
function closeSub() { document.getElementById('drw').classList.remove('on'); }
function goMain(v) { closeSub(); document.querySelectorAll('.view, .nbtn').forEach(el => el.classList.remove('on')); document.getElementById('v-'+v).classList.add('on'); document.getElementById('n-'+v)?.classList.add('on'); }
function goPanel(v, p, btn) { const el = document.getElementById('v-'+v); el.querySelectorAll('.stab, .panel').forEach(e => e.classList.remove('on')); btn.classList.add('on'); document.getElementById(v+'-'+p).classList.add('on'); }
function openModeSheet() { document.getElementById('mode-sheet').classList.add('on'); }
function closeModeSheet() { document.getElementById('mode-sheet').classList.remove('on'); }
function setCat(c, b) { cat = c; document.querySelectorAll('#v-markets .stab').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function setSort(s, b) { srt = s; document.querySelectorAll('#v-markets .sbtn').forEach(e => e.classList.remove('on')); b.classList.add('on'); renderM(); }
function setTMode(m, b) { document.querySelectorAll('#v-trade .stab').forEach(e => e.classList.remove('on')); b.classList.add('on'); document.getElementById('tm').innerText = m; }
function setSide(s) { side = s; document.getElementById('sb').style.background = s==='buy'?'var(--green)':'none'; document.getElementById('ss').style.background = s==='sell'?'var(--red)':'none'; document.getElementById('subbtn').style.background = s==='buy'?'var(--green)':'var(--red)'; updBtn(); }
function updBtn() { document.getElementById('subbtn').innerText = (side==='buy'?'Buy':'Sell') + ' ' + cur.s; }
function fillPct(p) { document.getElementById('ia').value = ((ST.usdt * p) / (+document.getElementById('ip').value || cur.pr)).toFixed(4); }
function toggleEye() { hideBal = !hideBal; document.getElementById('eye-btn').innerText = hideBal ? '👁️ Show' : '👁️ Hide'; sync(); }
function copyTxt(t) { navigator.clipboard?.writeText(t); msg('Copied: ' + t); }
function msg(m) { const t = document.getElementById('toast'); t.innerText = m; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 1800); }

async function liveTick() {
  try {
    const r = await fetch('https://binance.com');
    const arr = await r.json();
    const map = {};
    arr.forEach(item => { if (item.symbol.endsWith('USDT')) map[item.symbol.replace('USDT', '')] = item; });
    COINS.forEach(c => {
      if (map[c.s]) {
        c.pr = parseFloat(map[c.s].lastPrice);
        c.chg = parseFloat(map[c.s].priceChangePercent);
        const qv = parseFloat(map[c.s].quoteVolume);
        if (qv > 0) c.vol = qv >= 1e9 ? (qv/1e9).toFixed(2)+'B' : (qv/1e6).toFixed(1)+'M';
      }
    });
  } catch (e) {}
  renderM(); sync(); ob();
  const pFmt = cur.pr.toLocaleString('en-US', { minimumFractionDigits: cur.dec, maximumFractionDigits: cur.dec });
  document.getElementById('tpr').innerText = pFmt; document.getElementById('mid').innerText = pFmt;
}

if (ST.logged) document.getElementById('auth-gate').classList.add('hide');
renderM(); sync(); showOrd('open'); ob(); drawKline(); liveTick(); setInterval(liveTick, 4000);
