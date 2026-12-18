import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import { sampleBenefits, sampleHref } from '../data/sample.js';

/** 無料サンプル制作のご案内（「完成イメージを見てから決められます。」） */
export default function FreeSample({ id = 'sample' }) {
  return (
    <section className="section fs" id={id}>
      <div className="fs__bg" aria-hidden="true" />
      <div className="container container--mid fs__inner">
        <Reveal as="p" className="fs__en">
          Free Sample
        </Reveal>
        <Reveal as="h2" className="fs__title" variant="mask" delay={80}>
          <span className="nw">完成イメージを</span>
          <span className="nw">見てから決められます。</span>
        </Reveal>
        <Reveal className="fs__text" delay={140}>
          <p>
            ホームページを契約する前に、
            <br />
            どんな仕上がりになるか確認したい。
          </p>
          <p>
            そんなお客様のために、SmileWiseでは
            <br className="pc-only" />
            ご契約前に無料サンプルを制作しています。
          </p>
          <p>
            実際のデザインをご確認いただき、
            <br className="pc-only" />
            ご納得いただいてからご契約いただけます。
          </p>
        </Reveal>
        <ul className="fs__points">
          {sampleBenefits.map((b, i) => (
            <Reveal as="li" key={b.title} className="fs__point" delay={200 + i * 80}>
              <span className="fs__icon">
                <Icon name={b.icon} size={22} strokeWidth={1.8} />
              </span>
              {b.title}
            </Reveal>
          ))}
        </ul>
        <Reveal className="center" delay={420}>
          <Link to={sampleHref} className="btn btn--white btn--lg">
            無料サンプルを依頼する
            <Icon name="arrow" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
