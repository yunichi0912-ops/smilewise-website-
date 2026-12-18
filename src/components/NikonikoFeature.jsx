import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import CountUp from './CountUp.jsx';
import { nikoniko, nikonikoIncludes, nikonikoOptions, monthlyFor, yen, TAX } from '../data/pricing.js';

/** ニコニコプラン（初期制作費0円・月額2,525円〜）の大きな紹介ブロック＋月額料金に含まれるサービス */
export default function NikonikoFeature({ showIncludes = true }) {
  return (
    <>
      <div className="niko">
        <div className="niko__glow" aria-hidden="true" />
        <Reveal className="niko__main" variant="scale">
          <p className="niko__plan">
            <span className="niko__smile" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M12 22.5c1.8 3.2 4.7 5 8 5s6.2-1.8 8-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="15" cy="15.5" r="1.8" fill="currentColor" />
                <circle cx="25" cy="15.5" r="1.8" fill="currentColor" />
              </svg>
            </span>
            ホームページ制作「{nikoniko.name}」
          </p>
          <div className="niko__duo">
            <p className="niko__duo-item">
              <span className="niko__label">初期制作費</span>
              <span className="niko__price">
                <span className="count">{yen(nikoniko.initial)}</span>
                <span className="niko__yen">円</span>
              </span>
            </p>
            <p className="niko__duo-item">
              <span className="niko__label">月額</span>
              <span className="niko__price">
                <CountUp value={nikoniko.base} duration={1800} />
                <span className="niko__yen">
                  円〜<small>{TAX}</small>
                </span>
              </span>
            </p>
          </div>
          <p className="niko__pun">ニコ・ニコ ＝ 2,525。笑顔で始められるホームページ制作プランです。</p>
          <p className="niko__min">
            <Icon name="calendar" size={16} />
            最低契約期間 {nikoniko.minMonths}ヶ月・独自ドメイン／サーバー管理費込み
          </p>
        </Reveal>

        <div className="niko__side">
          <Reveal className="niko__item niko__item--best" delay={120}>
            <span className="niko__item-label">
              基本料金（月額）
              <em>1ページ目は基本料金に含まれます</em>
            </span>
            <span className="niko__item-value">
              {yen(nikoniko.base)}
              <small>円／月{TAX}</small>
            </span>
          </Reveal>
          <Reveal className="niko__item" delay={200}>
            <span className="niko__item-label">
              ページ追加
              <em>追加1ページにつき</em>
            </span>
            <span className="niko__item-value">
              <small className="niko__item-pre">＋</small>
              {yen(nikoniko.perPage)}
              <small>円／月{TAX}</small>
            </span>
          </Reveal>
          <Reveal className="niko__item" delay={260}>
            <span className="niko__item-label">
              料金の例
              <em>5ページの場合</em>
            </span>
            <span className="niko__item-value">
              {yen(monthlyFor(5))}
              <small>円／月{TAX}</small>
            </span>
          </Reveal>
          <Reveal className="niko__desc" delay={320}>
            <p>
              初期費用0円でホームページを持ち、月額料金で独自ドメイン・サーバーの管理や保守、公開後のサポートまでまとめてお任せいただけるプランです。ご契約前に、無料サンプルで完成イメージをご確認いただけます。
            </p>
            <Link to="/nikoniko#price" className="text-link">
              料金一覧・シミュレーターを見る <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
        </div>
      </div>

      {showIncludes && <IncludesGrid />}
    </>
  );
}

/** 月額料金に含まれるサービス（アイコン付き） */
export function IncludesGrid({ title = '月額料金に含まれるサービス' }) {
  return (
    <div className="includes" id="includes">
      {title && (
        <Reveal as="h3" className="includes__title">
          {title}
        </Reveal>
      )}
      <ul className="includes__grid includes__grid--10">
        {nikonikoIncludes.map((it, i) => (
          <Reveal as="li" key={it.title} className="include spot" delay={(i % 5) * 70}>
            <span className="include__icon">
              <Icon name={it.icon} size={22} />
            </span>
            <b>{it.title}</b>
            <span>{it.text}</span>
          </Reveal>
        ))}
      </ul>
      {nikonikoOptions.map((o) => (
        <Reveal key={o.title} as="p" className="includes__option">
          <span className="badge">ご希望の方</span>
          <span>
            <b>{o.title}</b>
            {o.text}
          </span>
        </Reveal>
      ))}
    </div>
  );
}
