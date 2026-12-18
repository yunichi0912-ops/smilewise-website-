import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Icon from '../components/Icon.jsx';
import Hero from '../components/Hero.jsx';
import CountUp from '../components/CountUp.jsx';
import CtaSection from '../components/CtaSection.jsx';
import SystemMockup from '../components/SystemMockup.jsx';
import BeforeAfter from '../components/BeforeAfter.jsx';
import WorksList from '../components/WorksList.jsx';
import NikonikoFeature, { IncludesGrid } from '../components/NikonikoFeature.jsx';
import PriceTable from '../components/PriceTable.jsx';
import PriceSimulator from '../components/PriceSimulator.jsx';
import FreeSample from '../components/FreeSample.jsx';
import FlowSteps from '../components/FlowSteps.jsx';
import ServiceGrid from '../components/ServiceGrid.jsx';
import FaqList from '../components/FaqList.jsx';
import DiagnosisBanner from '../components/DiagnosisBanner.jsx';
import AreaSection from '../components/AreaSection.jsx';
import { nikoniko, systemPrice, yen, TAX } from '../data/pricing.js';
import { sampleHref } from '../data/sample.js';
import { nikonikoFaq } from '../data/faq.js';
import { reasons } from '../data/reasons.js';

export default function Home() {
  return (
    <>
      {/* 1. ファーストビュー */}
      <Hero />

      {/* 2. ニコニコプラン（料金一覧・シミュレーター） */}
      <section className="section section--niko" id="nikoniko">
        <div className="container">
          <SectionTitle en="Price" lead={`初期費用${yen(nikoniko.initial)}円・月額制（サブスク型）だから、格安でも本格的なホームページを持てます。初期制作費${yen(nikoniko.initial)}円、月額${yen(nikoniko.base)}円（税込）から。1ページ目は基本料金に含まれ、ページを追加するごとに月額${yen(nikoniko.perPage)}円（税込）です。`}>
            ホームページ制作「ニコニコプラン」の料金
          </SectionTitle>
          <NikonikoFeature showIncludes={false} />
          <div className="price-zone" id="price">
            <PriceTable />
            <PriceSimulator />
          </div>
        </div>
      </section>

      {/* 3. 月額料金に含まれるサービス */}
      <section className="section section--tint">
        <div className="container">
          <SectionTitle en="All-in-One" lead="独自ドメインやサーバーの管理費も、すべて月額料金に含まれています。">
            月額料金に含まれるサービス
          </SectionTitle>
          <IncludesGrid title="" />
        </div>
      </section>

      {/* 4. 無料サンプル */}
      <FreeSample />

      {/* 5. 制作の流れ */}
      <section className="section" id="flow">
        <div className="container">
          <SectionTitle en="Flow" lead="ご契約の前に、無料サンプルで完成イメージをご確認いただけます。">
            制作の流れ
          </SectionTitle>
          <FlowSteps />
          <Reveal className="btn-row" delay={100}>
            <Link to={sampleHref} className="btn btn--primary btn--lg">
              無料サンプルを依頼する
              <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. 制作実績 */}
      <section className="section section--tint">
        <div className="container">
          <SectionTitle en="Works">制作実績</SectionTitle>
          <WorksList limit={3} />
          <Reveal className="center mt-l">
            <Link to="/works" className="btn btn--outline">
              制作実績一覧へ
              <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. サービス一覧 */}
      <section className="section">
        <div className="container">
          <SectionTitle en="Services" lead="ホームページ・ランディングページの制作から、名刺・チラシ・看板などのデザイン、業務管理システムの開発まで。">
            SmileWiseのサービス
          </SectionTitle>
          <ServiceGrid />
        </div>
      </section>

      {/* 8. 業務管理システム */}
      <section className="section dark-section">
        <div className="dark-section__bg" aria-hidden="true" />
        <div className="container">
          <div className="sysx">
            <div className="sysx__text">
              <Reveal as="p" className="tag-light">
                Main Service 02
              </Reveal>
              <Reveal as="h2" className="sysx__title" variant="mask" delay={80}>
                <span className="nw">バラバラの</span>
                <span className="nw">Excel管理から、</span>
                <br />
                <span className="nw">ひとつの</span>
                <span className="nw grad-text-light">システムへ。</span>
              </Reveal>
              <Reveal as="p" className="sysx__lead" delay={160}>
                会社に合わせた、使いやすい業務管理システムを制作します。
                見積書・請求書、顧客、案件・工事の進捗、売上・入金までをひとつにまとめ、
                北九州市の建設業・製造業・中小企業の業務効率化（DX）を支援します。
              </Reveal>
              <Reveal className="sysx__price" delay={220}>
                <span className="sysx__price-label">業務管理システム開発・導入</span>
                <span className="sysx__price-value">
                  <CountUp value={systemPrice.from} />
                  <small>円〜{TAX}</small>
                </span>
                <span className="sysx__price-note">{systemPrice.note}</span>
              </Reveal>
            </div>
            <Reveal className="sysx__visual" variant="right" delay={150}>
              <SystemMockup compact />
            </Reveal>
          </div>

          <Reveal className="glass-panel">
            <h3 className="glass-panel__title">導入前と導入後</h3>
            <BeforeAfter limit={3} />
          </Reveal>

          <Reveal className="btn-row" delay={100}>
            <Link to="/system" className="btn btn--white btn--lg">
              業務管理システムについて詳しく
              <Icon name="arrow" size={18} />
            </Link>
            <Link to="/contact?type=system" className="btn btn--outline-light btn--lg">
              システム導入を相談する
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 9. 選ばれる理由 */}
      <section className="section section--tint">
        <div className="container">
          <SectionTitle en="Why SmileWise">SmileWiseが選ばれる理由</SectionTitle>
          <div className="reasons">
            {reasons.map((r, i) => (
              <Reveal key={r.title} className="reason spot" delay={(i % 2) * 120}>
                <span className="reason__icon">
                  <Icon name={r.icon} size={26} />
                </span>
                <span className="reason__no">Reason {String(i + 1).padStart(2, '0')}</span>
                <h3 className="reason__title">{r.title}</h3>
                <p className="reason__text">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 対応エリア（北九州市向けページへ） */}
      <AreaSection />

      {/* よくある質問 */}
      <section className="section section--tint">
        <div className="container container--narrow">
          <SectionTitle en="FAQ">よくある質問</SectionTitle>
          <FaqList items={nikonikoFaq.slice(0, 12)} />
          <Reveal className="center mt-l">
            <Link to="/nikoniko#faq" className="btn btn--outline">
              よくある質問をすべて見る
              <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <DiagnosisBanner />

      {/* お問い合わせ */}
      <CtaSection />
    </>
  );
}
