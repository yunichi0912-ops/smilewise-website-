import { nikoniko, systemPrice, yen, price } from './pricing.js';

/**
 * サービス一覧。トップページ・サービス紹介ページ・料金ページで共通利用します。
 * 料金の数値は src/data/pricing.js で管理しています。
 */
export const services = [
  {
    id: 'web',
    icon: 'monitor',
    en: 'Website',
    title: 'ホームページ制作',
    plan: nikoniko.name,
    lead: `初期制作費${yen(nikoniko.initial)}円・月額${price(nikoniko.base, '〜')}で始める、ニコニコプラン。`,
    text: `企業の強みや想いを丁寧にヒアリングし、スマートフォン・タブレットでも見やすいホームページを制作します。独自ドメインの取得・更新、サーバー管理、SSL対応、SEO基本設定、お問い合わせフォーム、公開後の保守・サポートまで月額料金に含まれます。ご契約前に無料サンプルで完成イメージをご確認いただけます。`,
    priceLabel: `初期${yen(nikoniko.initial)}円・月額${yen(nikoniko.base)}円〜（税込）`,
    priceSub: `1ページ目は基本料金に含む・追加1ページにつき月額${yen(nikoniko.perPage)}円・最低契約期間${nikoniko.minMonths}ヶ月`,
    href: '/nikoniko',
    featured: true,
  },
  {
    id: 'system',
    icon: 'system',
    en: 'Business System',
    title: '業務管理システム開発・導入',
    lead: 'バラバラのExcel管理から、ひとつのシステムへ。',
    text: '見積書・請求書、顧客、案件・工事の進捗、売上・入金。会社ごとに異なる業務の流れに合わせて、パソコンでもスマートフォンでも使える業務管理システムをオーダーメイドで制作します。',
    priceLabel: '個別見積もり',
    priceSub: `目安 ${price(systemPrice.from, '〜')}・機能や規模に応じてお見積りします`,
    href: '/system',
    featured: true,
  },
  {
    id: 'recruit',
    icon: 'people',
    en: 'Landing Page',
    title: 'ランディングページ制作',
    lead: '集客・採用など、目的に合わせた1ページを。',
    text: '採用、商品・サービスの紹介、キャンペーンの告知など、目的に合わせて情報を1ページにわかりやすくまとめたランディングページ（LP）を制作します。求人媒体や広告からの誘導先としてもご活用いただけます。',
    priceLabel: 'お見積り',
  },
  {
    id: 'print',
    icon: 'print',
    en: 'Design',
    title: 'デザイン制作（名刺・チラシ・看板等）',
    orderHref: '/card-order',
    lead: '手に取った瞬間に、印象に残るデザインを。',
    text: '名刺・チラシ・パンフレット・ロゴ・看板など、紙媒体や店舗まわりのデザインを制作します。ホームページとデザインのトーンを揃えることで、会社としての統一感を高めます。名刺は注文フォームから、社員の方の分をまとめてご注文いただけます。',
    priceLabel: '個別見積もり',
  },
];
