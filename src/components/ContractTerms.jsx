import Reveal from './Reveal.jsx';
import { Link } from 'react-router-dom';
import { nikonikoIncludes, freeFixes, contractTerms } from '../data/pricing.js';

/** ニコニコプランのご契約条件（確定している条件のみ掲載） */
export default function ContractTerms() {
  return (
    <Reveal>
      <dl className="terms">
        {contractTerms.decided.map((t) => (
          <div key={t.label} className="terms__row terms__row--key">
            <dt>{t.label}</dt>
            <dd>{t.value}</dd>
          </div>
        ))}
        <div className="terms__row">
          <dt>月額料金に含まれるサービス</dt>
          <dd>
            {nikonikoIncludes.map((i) => i.title).join('／')}
            <small>表示価格はすべて税込です。</small>
          </dd>
        </div>
        <div className="terms__row">
          <dt>軽微な修正（月2回まで）</dt>
          <dd>
            {freeFixes.join('、')}
            <small>
              範囲外の作業は別途お見積りです。詳しくは<Link to="/nikoniko#scope">修正の範囲</Link>をご覧ください。
            </small>
          </dd>
        </div>
        <div className="terms__row">
          <dt>その他の条件</dt>
          <dd>{contractTerms.pendingNote}</dd>
        </div>
      </dl>
    </Reveal>
  );
}
