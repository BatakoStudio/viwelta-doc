import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const copy = {
  en: {
    title: 'Documentation',
    description: 'Learn to use Viwelta: hide elements, create shortcuts, save favorites, read aloud, and sync your setup.',
    tagline: 'Make Safari work your way.',
    start: 'Get started',
    playground: 'Practice with Viwelta',
    demoTitle: 'Try Viwelta step by step',
    demoText: 'Start by enabling Viwelta and checking that it opens. Then add demo data with your approval and try the practice activities.',
    demoLink: 'Start the guided setup',
    // image: '【画像：English Viwelta shortcut panel on a sample article, showing reading and navigation buttons】',
    sections: [
      {title: 'A clearer page', text: 'Hide unwanted elements, and restore them whenever you need.', link: 'Hide elements', to: '/docs/hide-elements'},
      {title: 'Your reading controls', text: 'Create shortcuts, arrange buttons, scroll automatically, or listen to text.', link: 'Explore shortcuts', to: '/docs/shortcuts'},
      {title: 'Pick up where you left off', text: 'Save reading progress, organize tags, check new content, and sync through iCloud.', link: 'Use favorites', to: '/docs/favorites'},
    ],
    support: 'Need help?', supportLink: 'Visit support', privacy: 'Privacy policy',
  },
  ja: {
    title: 'ドキュメント',
    description: 'ビエルタの使い方。要素の非表示、ショートカット、お気に入り、読み上げ、同期を紹介します。',
    tagline: 'Safari を、自分の使いやすい形に。',
    start: '使い方を見る',
    playground: '操作しながら学ぶ',
    demoTitle: '案内に沿って操作を体験する',
    demoText: 'ビエルタの有効化と開き方から順番に案内します。準備ができたら、承認してデモデータを追加し、実際の操作を試せます。',
    demoLink: 'はじめてのビエルタを始める',
    // image: '【画像：サンプル記事上で、日本語の読み上げ・移動ボタンを配置したビエルタのショートカットパネル】',
    sections: [
      {title: '見やすいページに', text: '不要な要素を隠し、必要になったら元に戻せます。', link: '非表示の使い方', to: '/docs/hide-elements'},
      {title: '読みやすい操作に', text: 'ショートカットを配置し、自動スクロールや読み上げを使えます。', link: 'ショートカットの使い方', to: '/docs/shortcuts'},
      {title: '続きから読む', text: '読んだページを保存し、タグ整理、新着確認、iCloud 同期を使えます。', link: 'お気に入りの使い方', to: '/docs/favorites'},
    ],
    support: 'お困りですか？', supportLink: 'サポートを見る', privacy: 'プライバシーポリシー',
  },
};

export default function Home(): ReactNode {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const text = copy[currentLocale === 'ja' ? 'ja' : 'en'];
  return (
    <Layout title={text.title} description={text.description}>
      <header className={`hero hero--primary ${styles.heroBanner}`}>
        <div className="container">
          <Heading as="h1" className="hero__title">{currentLocale === 'ja' ? 'ビエルタ' : 'Viwelta'}</Heading>
          <p className="hero__subtitle">{text.tagline}</p>
          <div className={styles.buttons}>
            <Link className="button button--secondary button--lg" to="/docs/intro">{text.start}</Link>
            <Link className="button button--secondary button--lg" href={`https://playground.viwelta.batako.net/${currentLocale === 'ja' ? 'ja' : 'en'}/`} target="_blank" rel="noopener noreferrer">{text.playground} ↗</Link>
          </div>
        </div>
      </header>
      <main className="container margin-top--xl margin-bottom--xl">
        <section className="margin-bottom--xl">
          <Heading as="h2">{text.demoTitle}</Heading>
          <p>{text.demoText}</p>
          <Link className="button button--primary" href={`https://playground.viwelta.batako.net/${currentLocale === 'ja' ? 'ja' : 'en'}/courses/basics/1/?start=1`} target="_blank" rel="noopener noreferrer">{text.demoLink} ↗</Link>
        </section>
        {/* Insert the localized screenshot described in copy above here. */}
        <div className="row">
          {text.sections.map(section => (
            <section key={section.to} className="col col--4 margin-bottom--lg">
              <Heading as="h2">{section.title}</Heading>
              <p>{section.text}</p>
              <Link to={section.to}>{section.link}</Link>
            </section>
          ))}
        </div>
        <section>
          <Heading as="h2">{text.support}</Heading>
          <p><Link to="/support">{text.supportLink}</Link> · <Link to="/privacy">{text.privacy}</Link></p>
        </section>
      </main>
    </Layout>
  );
}
