/**
 * 料金・プラン内容・契約条件のデータ
 * サイト全体の料金表示はすべてこのファイルから参照します（金額はすべて税込）。
 * 金額や条件を変更するときは、ここだけを書き換えてください。
 */

export const TAX = '（税込）';

export const yen = (n) => n.toLocaleString('ja-JP');
/** 例: 2,525円（税込） */
export const price = (n, suffix = '') => `${yen(n)}円${suffix}${TAX}`;

export const nikoniko = {
  name: 'ニコニコプラン',
  service: 'ホームページ制作',
  initial: 0, // 初期制作費（税込）
  base: 2525, // 基本料金・月額（税込）。1ページ目を含みます
  perPage: 1000, // 追加1ページあたりの月額（税込）
  minMonths: 12, // 最低契約期間（ヶ月）
  simMax: 20, // 料金シミュレーターで選べる最大ページ数（それ以上は個別相談）
  tableMax: 10, // 料金一覧に載せるページ数
};

/** ページ数ごとの月額料金（税込）：2,525円 ＋（ページ数 − 1）× 1,000円 */
export const monthlyFor = (pages) => nikoniko.base + (Math.max(1, Math.round(pages)) - 1) * nikoniko.perPage;
/** 12ヶ月間の合計（税込） */
export const YEAR_MONTHS = 12;
export const yearTotalFor = (pages) => monthlyFor(pages) * YEAR_MONTHS;

/** 料金一覧（1〜10ページ） */
export const priceTable = Array.from({ length: nikoniko.tableMax }, (_, i) => ({ pages: i + 1, monthly: monthlyFor(i + 1) }));

/** 月額料金に含まれるサービス */
export const nikonikoIncludes = [
  { icon: 'globe', title: '独自ドメイン取得・更新費用', text: 'ホームページのアドレス（独自ドメイン）の取得と、毎年の更新費用が含まれます。' },
  { icon: 'server', title: 'サーバー管理', text: 'ホームページを公開するサーバーの契約・管理を行います。' },
  { icon: 'phone', title: 'スマートフォン対応', text: 'スマートフォンで見やすく、電話やLINEにもすぐつながるレイアウトで制作します。' },
  { icon: 'tablet', title: 'タブレット対応', text: 'タブレットでも読みやすいレイアウトに自動で切り替わります。' },
  { icon: 'search', title: 'SEO基本設定', text: 'ページごとのタイトル・説明文など、検索エンジン向けの基本設定を行います。' },
  { icon: 'lock', title: 'SSL対応', text: '通信を暗号化（https）し、安心して閲覧できる状態にします。' },
  { icon: 'wrench', title: 'ホームページ保守管理', text: '公開後も、ホームページが正しく表示される状態を保ちます。' },
  { icon: 'mail', title: 'お問い合わせフォーム', text: 'ホームページにお問い合わせフォームを設置し、管理します。' },
  { icon: 'pen', title: '軽微な文章・画像修正（月2回まで）', text: '文章の修正や写真の差し替えなど、軽微な修正を月2回までご依頼いただけます。' },
  { icon: 'chat', title: '公開後のサポート', text: '公開後の使い方や更新のご相談に、わかりやすい言葉で対応します。' },
];

/** ご希望の方に対応するサービス（プランの標準内容とは別に紹介） */
export const nikonikoOptions = [
  { title: 'Googleアナリティクスの設定', text: 'ご希望の方には、アクセス状況を確認できるGoogleアナリティクスの設定にも対応します。' },
];

/**
 * お支払い方法（クレジットカード決済〈Stripe〉・銀行振込）
 * 決済リンク・振込先口座はサイトに掲載せず、ご契約時に個別にご案内します。
 */
export const paymentMethods = [
  { id: 'card', label: 'クレジットカード決済', via: 'Stripe', monthly: '毎月のクレジットカード決済（お手続きの方法はご契約時にご案内します）' },
  { id: 'bank', label: '銀行振込', via: '請求書', monthly: '毎月請求書を発行し、指定期日までにお振込み' },
];
/** お支払いに関する共通事項 */
export const paymentCommon = [
  `初期制作費は${yen(nikoniko.initial)}円です。お支払いは毎月の月額料金のみです`,
  `最低契約期間は${nikoniko.minMonths}ヶ月です`,
  '銀行振込の振込手数料は、お客様のご負担となります',
  '初回のご入金を確認したあとに、本制作を開始します',
  '毎月の具体的なお支払い期日は、ご契約時にご案内します',
];
/** サイト上で決済の準備が完了していると誤解されないための案内 */
export const paymentProcedureNote =
  'クレジットカード決済のお手続き（決済ページ）や、振込先口座・請求書は、ご契約時に個別にご案内します。このサイト上でお支払いいただくことはありません。';

/** 軽微な修正（月2回まで）の例 */
export const freeFixes = [
  '文章の修正',
  '営業時間や電話番号の変更',
  '支給写真の差し替え',
  'リンクの修正',
  '既存ページ内の軽微なレイアウト調整',
];

/** 別途お見積りとなる作業 */
export const extraWorks = [
  '全面リニューアル',
  '大幅なデザイン変更',
  '新規画像の制作',
  '写真撮影',
  '文章の作成',
  '予約・決済機能',
  'システム開発',
];

export const fixNote = '軽微な文章・画像の修正は、月2回までご依頼いただけます。作業内容に応じて、対応期間を調整させていただく場合があります。';

/**
 * 契約条件
 * decided: 確定している条件（サイトに掲載）
 * 未確定の条件（最低契約期間後の更新・解約の手続き、途中解約時の扱い、ページ数変更時の料金の切り替え時期、
 * 解約時のドメイン・データの扱い、月2回を超える修正の扱い）は正式決定後に decided へ追加してください。
 * 決定前はサイト上で「ご契約前にご説明します」と表示します。
 */
export const contractTerms = {
  decided: [
    { label: '初期制作費', value: `${yen(nikoniko.initial)}円` },
    { label: '月額料金', value: `${yen(nikoniko.base)}円（1ページ）＋ 追加1ページにつき${yen(nikoniko.perPage)}円（税込）` },
    { label: '最低契約期間', value: `${nikoniko.minMonths}ヶ月` },
    { label: '月額料金に含まれる費用', value: '独自ドメインの取得・更新費用、サーバー管理費' },
    { label: 'お支払い方法', value: 'クレジットカード決済（Stripe）または銀行振込（毎月）' },
    { label: '振込手数料', value: '銀行振込の場合、振込手数料はお客様のご負担となります' },
    { label: '本制作の開始', value: 'ご契約後、初回のご入金を確認したあとに開始します' },
    { label: 'お支払い期日', value: '毎月の具体的なお支払い期日は、ご契約時にご案内します' },
  ],
  pendingNote:
    'その他のご契約条件（最低契約期間後の更新・解約の手続き、ページ数を変更したときの料金の切り替え時期など）は、ご契約前に個別にご説明します。',
};

export const systemPrice = {
  name: '業務管理システム開発・導入',
  label: '個別見積もり',
  note: '必要な機能や規模に応じて、ヒアリングのうえ個別にお見積りします。',
};
