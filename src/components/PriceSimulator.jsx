import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { track } from '../lib/analytics.js';
import { nikoniko, monthlyFor, yearTotalFor, YEAR_MONTHS, yen, TAX } from '../data/pricing.js';

/** 値が変わったとき、前の値から新しい値へ滑らかに数字を変化させる */
function Tween({ value, duration = 450 }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = from.current;
    if (start === value) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      from.current = value;
      setShown(value);
      return undefined;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const n = Math.round(start + (value - start) * eased);
      from.current = n;
      setShown(n);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return yen(shown);
}

/**
 * 料金シミュレーター（ページ数 1〜20。それ以上は個別相談）
 * 月額料金 = 基本料金 2,525円 ＋（ページ数 − 1）× 1,000円（税込）
 */
export default function PriceSimulator() {
  const [pages, setPages] = useState(1);
  const max = nikoniko.simMax;
  const set = (n) => setPages(Math.min(max, Math.max(1, Number(n) || 1)));
  const monthly = monthlyFor(pages);
  const year = yearTotalFor(pages);
  const fill = ((pages - 1) / (max - 1)) * 100;

  // 計測：ページ数を変更したら、操作が止まってから1回だけ送信（初期表示では送らない）
  const lastPages = useRef(pages);
  useEffect(() => {
    if (lastPages.current === pages) return undefined;
    lastPages.current = pages;
    const t = setTimeout(() => track('simulator_change', { pages, value: monthly, currency: 'JPY' }), 1200);
    return () => clearTimeout(t);
  }, [pages, monthly]);

  return (
    <Reveal className="sim spot" id="simulator">
      <p className="sim__head">
        <Icon name="yen" size={20} />
        料金シミュレーター
      </p>

      <div className="sim__control">
        <p className="sim__label" id="sim-pages-label">
          ページ数を選んでください
        </p>
        <div className="sim__stepper">
          <button type="button" className="sim__btn" onClick={() => set(pages - 1)} disabled={pages <= 1} aria-label="ページ数を1減らす">
            <Icon name="minus" size={22} strokeWidth={2.2} />
          </button>
          <p className="sim__pages" aria-live="polite">
            <b>{pages}</b>
            <span>ページ</span>
          </p>
          <button type="button" className="sim__btn" onClick={() => set(pages + 1)} disabled={pages >= max} aria-label="ページ数を1増やす">
            <Icon name="plus" size={22} strokeWidth={2.2} />
          </button>
        </div>
        <input
          type="range"
          className="sim__range"
          min="1"
          max={max}
          step="1"
          value={pages}
          onChange={(e) => set(e.target.value)}
          aria-labelledby="sim-pages-label"
          aria-valuetext={`${pages}ページ`}
          style={{ '--fill': `${fill}%` }}
        />
        <div className="sim__scale" aria-hidden="true">
          <span>1</span>
          <span>{max}ページ</span>
        </div>
      </div>

      <dl className="sim__result">
        <div>
          <dt>選択ページ数</dt>
          <dd>
            <b>{pages}</b>ページ
          </dd>
        </div>
        <div>
          <dt>初期制作費</dt>
          <dd>
            <b>{yen(nikoniko.initial)}</b>円
          </dd>
        </div>
        <div className="sim__main">
          <dt>
            月額料金<small>{TAX}</small>
          </dt>
          <dd aria-live="polite">
            <b className="sim__big">
              <Tween value={monthly} />
            </b>
            円
          </dd>
        </div>
        <div className="sim__year">
          <dt>
            {YEAR_MONTHS}ヶ月間の合計<small>{TAX}</small>
          </dt>
          <dd>
            <b>
              <Tween value={year} />
            </b>
            円
          </dd>
        </div>
      </dl>
      <p className="sim__formula">
        計算方法：{yen(nikoniko.base)}円（1ページ目）＋ 追加{pages - 1}ページ × {yen(nikoniko.perPage)}円
      </p>
      <p className={`sim__over${pages >= max ? ' is-on' : ''}`}>
        <Icon name="chat" size={18} />
        {max + 1}ページ以上をご希望の場合は、個別にご相談ください。
      </p>

      <Link to={`/contact?type=web&pages=${pages}`} className="btn btn--primary btn--lg sim__cta">
        この内容で無料相談する
        <Icon name="arrow" size={18} />
      </Link>
      <p className="sim__note">※ 表示価格はすべて税込です。最低契約期間は{nikoniko.minMonths}ヶ月です。</p>
    </Reveal>
  );
}
