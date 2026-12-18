import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import CountUp from './CountUp.jsx';
import { site } from '../data/site.js';
import { nikoniko, systemPrice, yen, TAX } from '../data/pricing.js';
import { sampleHref } from '../data/sample.js';

/**
 * トップページのファーストビュー
 * 動くグラデーション背景 ＋ 奥行きのあるガラス調カード（PCではマウスに合わせて立体的に傾く）
 */
export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!el || !fine || reduce) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" ref={ref}>
      <div className="hero__bg" aria-hidden="true">
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
        <span className="hero__grid" />
        <span className="hero__noise" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="pulse" aria-hidden="true" />
            Web &amp; DX Partner in Kitakyushu
          </p>
          <h1 className="hero__title">
            <span className="hero__kicker">北九州・筑豊のホームページ制作</span>
            <span className="hero__line">
              <span>あなたの想いを、</span>
            </span>
            <span className="hero__line hero__line--grad">
              <span className="grad-text">カタチに。</span>
            </span>
          </h1>

          <Link to="/nikoniko" className="price-plate price-plate--duo spot" aria-label={`${nikoniko.name}：初期制作費${yen(nikoniko.initial)}円、月額${yen(nikoniko.base)}円から（税込）`}>
            <span className="price-plate__head">
              <span className="price-plate__plan">{nikoniko.name}</span>
              <span className="price-plate__label">ホームページ制作</span>
            </span>
            <span className="price-plate__duo" aria-hidden="true">
              <span className="price-plate__cell">
                <span className="price-plate__cap">初期制作費</span>
                <span className="price-plate__price">
                  <span className="count">{yen(nikoniko.initial)}</span>
                  <span className="price-plate__yen">円</span>
                </span>
              </span>
              <span className="price-plate__cell price-plate__cell--main">
                <span className="price-plate__cap">月額</span>
                <span className="price-plate__price">
                  <CountUp value={nikoniko.base} duration={1600} />
                  <span className="price-plate__yen">
                    円〜<small>{TAX}</small>
                  </span>
                </span>
              </span>
            </span>
            <span className="price-plate__meta">
              <span>
                1ページ目は基本料金に含む・追加1ページ <b>＋{yen(nikoniko.perPage)}円</b>／月
              </span>
              <span>
                独自ドメイン・サーバー管理費込み／最低契約期間 <b>{nikoniko.minMonths}ヶ月</b>
              </span>
            </span>
          </Link>

          <p className="hero__lead">
            <span className="nw">北九州・筑豊のホームページ制作なら</span>
            <span className="nw">{site.name}にお任せください。</span>
            <br />
            <span className="nw">制作から公開後の管理まで、</span>
            <span className="nw">まとめてサポート。</span>
          </p>

          <div className="hero__actions">
            <Link to={sampleHref} className="btn btn--primary btn--lg">
              無料サンプルを依頼する
              <Icon name="arrow" size={18} />
            </Link>
            <a href="#simulator" className="btn btn--glass btn--lg">
              料金をシミュレーションする
            </a>
          </div>
          <Link to="/diagnosis" className="hero__diag">
            <span className="hero__diag-badge">1分</span>
            4つの質問でわかる「無料ホームページ診断」
            <Icon name="arrow" size={16} />
          </Link>
        </div>

        <div className="hero__stage" aria-hidden="true">
          <div className="stage">
            <div className="ring" />
            <div className="glass glass--plan">
              <p className="glass__label">
                <Icon name="monitor" size={14} /> {nikoniko.name}に含まれる内容
              </p>
              <ul className="glass__list">
                <li>独自ドメイン取得・更新費用</li>
                <li>サーバー管理・SSL対応</li>
                <li>スマホ・タブレット対応</li>
                <li>SEO基本設定・お問い合わせフォーム</li>
                <li>軽微な修正（月2回まで）</li>
              </ul>
              <div className="glass__bar">
                <i />
              </div>
              <p className="glass__foot">すべて月額料金に含まれます</p>
            </div>
            <div className="glass glass--dash">
              <p className="glass__label">
                <Icon name="system" size={14} /> 業務管理システム
              </p>
              <div className="mini-kpis">
                <span>
                  <em>進行中の案件</em>
                  <b>12</b>
                </span>
                <span>
                  <em>入金待ち</em>
                  <b>3</b>
                </span>
              </div>
              <div className="mini-chart">
                {[38, 52, 46, 64, 58, 80, 72].map((h, i) => (
                  <i key={i} style={{ height: `${h}%`, '--i': i }} />
                ))}
              </div>
              <p className="glass__note">画面イメージ</p>
            </div>
            <div className="glass glass--chip">
              <Icon name="check" size={16} strokeWidth={2.2} />
              Excel → ひとつのシステムへ
            </div>
          </div>
        </div>
      </div>

      <div className="container hero__cards">
        <Link to="/nikoniko" className="hero-card spot">
          <span className="hero-card__tag">Main Service 01</span>
          <span className="hero-card__title">ホームページ制作 {nikoniko.name}</span>
          <span className="hero-card__price">
            初期 <b>{yen(nikoniko.initial)}</b>円・月額 <b>{yen(nikoniko.base)}</b>円〜{TAX}
          </span>
          <Icon name="arrow" size={20} className="hero-card__arrow" />
        </Link>
        <Link to="/system" className="hero-card spot">
          <span className="hero-card__tag">Main Service 02</span>
          <span className="hero-card__title">業務管理システム開発・導入</span>
          <span className="hero-card__price">
            <b>{yen(systemPrice.from)}</b>円〜{TAX} <small>個別見積もり</small>
          </span>
          <Icon name="arrow" size={20} className="hero-card__arrow" />
        </Link>
      </div>
    </section>
  );
}
