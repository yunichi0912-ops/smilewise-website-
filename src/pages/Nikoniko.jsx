import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Icon from '../components/Icon.jsx';
import CtaSection from '../components/CtaSection.jsx';
import NikonikoFeature from '../components/NikonikoFeature.jsx';
import PriceTable from '../components/PriceTable.jsx';
import PriceSimulator from '../components/PriceSimulator.jsx';
import FreeSample from '../components/FreeSample.jsx';
import FlowSteps from '../components/FlowSteps.jsx';
import PaymentMethods from '../components/PaymentMethods.jsx';
import FixScope from '../components/FixScope.jsx';
import ContractTerms from '../components/ContractTerms.jsx';
import FaqList from '../components/FaqList.jsx';
import DiagnosisBanner from '../components/DiagnosisBanner.jsx';
import { nikonikoFaq } from '../data/faq.js';
import { nikoniko, yen } from '../data/pricing.js';
import { sampleHref } from '../data/sample.js';

const toc = [
  { id: 'plan', label: 'プラン内容' },
  { id: 'price', label: '料金一覧' },
  { id: 'simulator', label: 'シミュレーター' },
  { id: 'sample', label: '無料サンプル' },
  { id: 'flow', label: '制作の流れ' },
  { id: 'methods', label: 'お支払い方法' },
  { id: 'scope', label: '修正の範囲' },
  { id: 'contract', label: '契約条件' },
  { id: 'faq', label: 'よくある質問' },
];

export default function Nikoniko() {
  return (
    <>
      <PageHero
        en="Nikoniko Plan"
        title="ニコニコプラン"
        lead={`初期制作費${yen(nikoniko.initial)}円・月額${yen(nikoniko.base)}円（税込）から始めるホームページ制作プラン。1ページ目は基本料金に含まれ、追加1ページにつき月額${yen(nikoniko.perPage)}円（税込）。独自ドメイン・サーバー管理費込みで、制作から公開後の管理までまとめてサポートします。`}
        crumbs={['ニコニコプラン']}
      />

      <section className="section section--niko" id="plan">
        <div className="container">
          <nav className="chip-nav chip-nav--tight" aria-label="ページ内の項目">
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="chip-nav__item">
                {t.label}
              </a>
            ))}
          </nav>
          <NikonikoFeature />
        </div>
      </section>

      <section className="section section--tint" id="price">
        <div className="container">
          <SectionTitle en="Price" lead="ページ数を選ぶと、月額料金と12ヶ月間の合計がすぐにわかります。表示価格はすべて税込です。">
            料金一覧と料金シミュレーター
          </SectionTitle>
          <div className="price-zone">
            <PriceTable />
            <PriceSimulator />
          </div>
        </div>
      </section>

      <FreeSample />

      <section className="section" id="flow">
        <div className="container">
          <SectionTitle en="Flow">制作の流れ</SectionTitle>
          <FlowSteps />
          <Reveal className="btn-row" delay={100}>
            <Link to={sampleHref} className="btn btn--primary btn--lg">
              無料サンプルを依頼する
              <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" id="methods">
        <div className="container container--mid">
          <SectionTitle en="Payment Method" lead="クレジットカード決済（Stripe）と銀行振込からお選びいただけます。">
            お支払い方法
          </SectionTitle>
          <PaymentMethods />
        </div>
      </section>

      <section className="section" id="scope">
        <div className="container container--mid">
          <SectionTitle en="Update" lead="軽微な文章・画像の修正は、月2回まで月額料金の範囲で対応します。">
            修正の範囲と別途お見積り
          </SectionTitle>
          <FixScope />
        </div>
      </section>

      <section className="section section--tint" id="contract">
        <div className="container container--narrow">
          <SectionTitle en="Contract">ご契約条件</SectionTitle>
          <ContractTerms />
          <Reveal className="center mt-l">
            <Link to="/pricing" className="btn btn--outline">
              すべての料金を見る
              <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container container--narrow">
          <SectionTitle en="FAQ">ニコニコプランのよくある質問</SectionTitle>
          <FaqList items={nikonikoFaq} />
        </div>
      </section>

      <DiagnosisBanner />

      <CtaSection type="sample" title="ニコニコプランで、ホームページを始めませんか。" text="「どんなページを作れるか知りたい」「費用の詳細を聞きたい」など、お気軽にご相談ください。無料サンプルの制作、ご相談・お見積りは無料です。" />
    </>
  );
}
