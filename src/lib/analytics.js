/**
 * Googleアナリティクス（GA4）
 *
 * 環境変数 VITE_GA_MEASUREMENT_ID に測定ID（例：G-XXXXXXXXXX）を設定してビルドすると有効になります。
 * 未設定（または形式が違う）場合は、計測用のスクリプトを一切読み込みません。
 *
 * 個人情報は送信しません：
 * ・フォームの入力内容（お名前・メールアドレス・電話番号・会社名・本文など）は送信しない
 * ・電話番号やLINE・InstagramのURLそのものも送信しない（どこのボタンが押されたかだけ）
 * ・ページのURLはクエリ（?以降）とハッシュ（#以降）を除いて送信する
 * ・Googleシグナル・広告のパーソナライズは無効
 *
 * 送信するイベント
 *   page_view                 … ページの表示（画面遷移ごと）
 *   phone_click               … 電話リンクのタップ
 *   line_click                … 公式LINEリンクのタップ
 *   instagram_click           … Instagramリンクのタップ
 *   sample_request_click      … 「無料サンプルを依頼する」などのボタン
 *   simulator_change          … 料金シミュレーターでページ数を変更（操作が止まってから1回）
 *   simulator_consult_click   … 料金シミュレーターの「この内容で無料相談する」
 *   contact_submit_success    … お問い合わせ・無料サンプル制作・名刺注文の送信成功（form_name で区別）
 * 共通パラメータ link_area … ボタンの場所（header / footer / floating_bar / hero / セクションID など）
 */
const RAW_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
export const GA_ID = !import.meta.env.VITE_SINGLE_FILE && /^G-[A-Z0-9]{4,}$/.test(RAW_ID) ? RAW_ID : '';

const enabled = () => Boolean(GA_ID) && typeof window !== 'undefined' && typeof window.gtag === 'function';

/** URLから ? と # 以降を除いたページの場所 */
const cleanLocation = (pathname = window.location.pathname) => `${window.location.origin}${pathname}`;

/** ボタンが置かれている場所（個人を特定しない、画面上の位置の名前だけ） */
const areaOf = (el) => {
  if (el.closest('.floating-cta')) return 'floating_bar';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('.hero')) return 'hero';
  const section = el.closest('section[id]');
  return section ? section.id : 'content';
};

export function track(name, params = {}) {
  if (!enabled()) return;
  window.gtag('event', name, params);
}

export function trackPageView(pathname) {
  if (!enabled()) return;
  window.gtag('set', { page_location: cleanLocation(pathname) });
  window.gtag('event', 'page_view', { page_location: cleanLocation(pathname), page_title: document.title });
}

/** リンクのクリックをまとめて計測（電話・LINE・Instagram・無料サンプル・シミュレーター） */
function onClick(e) {
  const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const link_area = areaOf(a);
  if (href.startsWith('tel:')) track('phone_click', { link_area });
  else if (/(^|\/\/)(line\.me|lin\.ee)\//.test(href)) track('line_click', { link_area });
  else if (/instagram\.com\//.test(href)) track('instagram_click', { link_area });
  else if (a.classList.contains('sim__cta')) {
    const pages = Number(new URLSearchParams(href.split('?')[1] || '').get('pages')) || undefined;
    track('simulator_consult_click', { link_area, pages });
  } else if (/[?&]type=sample(&|$)/.test(href)) track('sample_request_click', { link_area });
}

let started = false;
/** 計測の開始（測定IDが設定されている場合のみ、gtag.js を読み込む） */
export function initAnalytics() {
  if (!GA_ID || started || typeof window === 'undefined') return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    send_page_view: false, // ページ表示は画面遷移ごとに trackPageView で送信
    page_location: cleanLocation(),
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  document.addEventListener('click', onClick, true);
}
