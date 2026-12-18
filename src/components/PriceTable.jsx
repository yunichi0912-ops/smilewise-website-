import Reveal from './Reveal.jsx';
import { nikoniko, priceTable, yen, TAX } from '../data/pricing.js';

/** ニコニコプランの料金一覧（1〜10ページ・税込） */
export default function PriceTable() {
  return (
    <Reveal className="ptable spot">
      <p className="ptable__head">
        <span>料金一覧</span>
        <small>すべて税込・初期制作費{yen(nikoniko.initial)}円</small>
      </p>
      <table className="ptable__table">
        <caption className="sr-only">ページ数ごとの月額料金（税込）</caption>
        <thead>
          <tr>
            <th scope="col">ページ数</th>
            <th scope="col">月額料金{TAX}</th>
          </tr>
        </thead>
        <tbody>
          {priceTable.map((r) => (
            <tr key={r.pages} className={r.pages === 1 ? 'is-base' : undefined}>
              <th scope="row">
                {r.pages}ページ
                {r.pages === 1 && <span className="ptable__tag">基本料金</span>}
              </th>
              <td>
                <b>{yen(r.monthly)}</b>円
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ptable__note">
        1ページ目は基本料金に含まれます。追加1ページにつき月額{yen(nikoniko.perPage)}円です。{nikoniko.tableMax + 1}ページ以上も同じ計算です（料金シミュレーターでご確認いただけます）。
      </p>
    </Reveal>
  );
}
