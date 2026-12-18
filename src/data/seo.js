/**
 * ページごとのSEO情報（タイトル・説明文）。
 * ビルド時の静的HTML生成（scripts/prerender.mjs）と、画面遷移時の <title> 更新の両方で使われます。
 */
import { site } from './site.js';
import { nikoniko, systemPrice, yen, price } from './pricing.js';
import { nikonikoFaq } from './faq.js';
import { kitakyushuPath, kitakyushuFaq, areaNames } from './kitakyushu.js';

const brand = `${site.name}（${site.nameKana}）`;

/** ニコニコプランの料金（構造化データ用）：初期制作費0円・月額（1ページ）＋追加1ページの月額 */
export const nikonikoOffer = (siteUrl) => ({
  '@type': 'Offer',
  name: `ホームページ制作「${nikoniko.name}」`,
  description: `初期制作費${yen(nikoniko.initial)}円。月額${yen(nikoniko.base)}円（1ページ目を含む）、追加1ページにつき月額${yen(nikoniko.perPage)}円。最低契約期間${nikoniko.minMonths}ヶ月（税込）。`,
  price: nikoniko.base,
  priceCurrency: 'JPY',
  priceSpecification: [
    {
      '@type': 'UnitPriceSpecification',
      name: '月額料金（1ページ）',
      price: nikoniko.base,
      priceCurrency: 'JPY',
      unitCode: 'MON',
      valueAddedTaxIncluded: true,
    },
    {
      '@type': 'UnitPriceSpecification',
      name: '初期制作費',
      price: nikoniko.initial,
      priceCurrency: 'JPY',
      valueAddedTaxIncluded: true,
    },
  ],
  url: `${siteUrl}/nikoniko`,
});
/** 全ページのタイトル末尾に屋号（英字＋カタカナ）を入れ、サイト名として認識されやすくする */
const suffix = `｜${brand}`;

export const pages = [
  {
    path: '/',
    title: `北九州・筑豊のホームページ制作なら${brand}｜初期費用0円・月額${yen(nikoniko.base)}円〜`,
    description: `北九州市・筑豊（飯塚・直方）を中心に福岡県のホームページ制作を行う${brand}。初期制作費${yen(nikoniko.initial)}円、月額${price(nikoniko.base)}からのサブスク型で、独自ドメイン・サーバー管理費込み。ご契約前に無料サンプルを制作します。`,
  },
  {
    path: '/nikoniko',
    title: `ニコニコプラン｜初期費用0円・月額${yen(nikoniko.base)}円〜のサブスク型ホームページ制作${suffix}`,
    description: `ホームページ制作「${nikoniko.name}」は初期制作費${yen(nikoniko.initial)}円、月額${price(nikoniko.base)}から（1ページ目を含む・追加1ページにつき月額${yen(nikoniko.perPage)}円）。独自ドメイン・サーバー管理・SSL・SEO基本設定・保守込み。料金シミュレーターと無料サンプルあり。`,
    // よくある質問の構造化データ（検索結果に表示される場合があります）
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: nikonikoFaq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  },
  {
    path: '/services',
    title: `サービス一覧｜北九州市・筑豊のホームページ・LP制作、デザイン、業務システム${suffix}`,
    description: `北九州市・筑豊の${brand}のサービス一覧。初期費用0円のホームページ制作（${nikoniko.name}）、ランディングページ制作、名刺・チラシ・看板などのデザイン制作、業務管理システム開発（個別見積もり）。`,
  },
  {
    path: '/system',
    title: `業務管理システム開発・導入｜北九州市・筑豊の企業向け${suffix}`,
    description: `見積書・請求書、顧客・取引先、案件・工事進捗、売上・入金をひとつにまとめる業務管理システムを、北九州市・筑豊の建設業・製造業・中小企業向けにオーダーメイドで開発・導入します。${price(systemPrice.from, '〜')}（個別見積もり）。`,
  },
  {
    path: '/works',
    title: `制作実績｜北九州市・筑豊のホームページ制作${suffix}`,
    description: `北九州市・筑豊の${brand}が制作したホームページ・デザイン・業務システムの実績を、掲載許可をいただいたものから順次ご紹介します。`,
  },
  {
    path: '/pricing',
    title: `料金案内｜初期費用0円・月額${yen(nikoniko.base)}円〜のホームページ制作（税込）${suffix}`,
    description: `ホームページ制作「${nikoniko.name}」の料金。初期制作費${yen(nikoniko.initial)}円、月額${yen(nikoniko.base)}円（1ページ）＋追加1ページにつき${yen(nikoniko.perPage)}円（税込）。ページ数別の料金一覧と料金シミュレーター、お支払い方法、契約条件。業務管理システム・デザイン制作は個別見積もり。`,
  },
  {
    path: '/about',
    title: `事業概要｜北九州市八幡西区のホームページ制作・システム開発${suffix}`,
    description: `${brand}の事業概要。代表：${site.representative}。所在地：${site.addressRegion}${site.addressLocality}。北九州市・筑豊を中心に、ホームページ制作、LP制作、名刺・チラシ・ロゴ制作、業務管理システム開発・導入、IT・DX支援を行っています。`,
  },
  {
    path: kitakyushuPath,
    title: `北九州市のホームページ制作｜八幡西区から小倉・若松・遠賀・直方まで対応${suffix}`,
    description: `八幡西区が拠点の${brand}による、北九州市向けホームページ制作のご案内。初期制作費${yen(nikoniko.initial)}円・月額${yen(nikoniko.base)}円〜（税込）の料金、建設業・製造業向けのページづくり、掲載情報のチェックリスト、無料サンプルから始める制作の流れ。`,
    // FAQ・パンくず・サービスの構造化データ（ビルド時に公開URLと事業者情報を受け取って生成）
    jsonLd: ({ siteUrl, business }) => ({
      '@context': 'https://schema.org',
      '@graph': [
        business,
        {
          '@type': 'Service',
          '@id': `${siteUrl}${kitakyushuPath}#service`,
          name: '北九州市のホームページ制作',
          serviceType: 'ホームページ制作',
          provider: { '@id': business['@id'] },
          areaServed: areaNames.map((name) => ({ '@type': 'AdministrativeArea', name })),
          offers: nikonikoOffer(siteUrl),
          url: `${siteUrl}${kitakyushuPath}`,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'ホーム', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: '北九州市のホームページ制作', item: `${siteUrl}${kitakyushuPath}` },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: kitakyushuFaq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    }),
  },
  {
    path: '/diagnosis',
    title: `無料ホームページ診断・無料デザイン案｜北九州市・筑豊のホームページ制作${suffix}`,
    description: `4つの質問に答えるだけで、あなたに合うホームページの種類と構成例、料金の目安がわかる無料診断。診断結果をもとに無料のデザイン案（簡易版）もお申し込みいただけます。お申し込みで契約・支払いは発生しません。北九州市・筑豊の${brand}。`,
  },
  {
    path: '/card-order',
    title: `名刺注文フォーム｜北九州市・筑豊の名刺印刷・デザイン${suffix}`,
    description: `${brand}の名刺注文フォーム。社員の方の名刺を人数分まとめて注文できます。極上紙・普通紙、50〜500枚、料金は自動計算（税込・概算）。お支払い方法は注文確認後にLINEまたはメールでご案内します。`,
  },
  {
    path: '/contact',
    title: `お問い合わせ（電話・LINE・メール）${suffix}`,
    description: `ホームページ制作・業務管理システムのご相談・お見積りは無料です。電話（${site.tel}）、LINE、メールフォームからお気軽にどうぞ。北九州市・筑豊を中心に対応しています。`,
  },
  {
    path: '/privacy',
    title: `プライバシーポリシー${suffix}`,
    description: `${brand}の個人情報の取り扱い（取得する情報、利用目的、外部サービスの利用、開示等のご請求、お問い合わせ窓口）について。`,
  },
];

export const notFoundPage = {
  path: '/404',
  title: `ページが見つかりません｜${brand}`,
  description: 'お探しのページは見つかりませんでした。',
};

/** 末尾のスラッシュを除いたパス（/kitakyushu-homepage/ と /kitakyushu-homepage を同じページとして扱う） */
export const normalizePath = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname) || '/';

export const findPage = (pathname) => pages.find((p) => normalizePath(p.path) === normalizePath(pathname)) ?? notFoundPage;
