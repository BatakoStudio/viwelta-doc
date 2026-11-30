import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout title="ドキュメント" description="Viwelta の使い方とサポート情報。Safari のページを使いやすくするためのガイドです。">
      <header className={`hero hero--primary ${styles.heroBanner}`}>
        <div className="container">
          <Heading as="h1" className="hero__title">Viwelta</Heading>
          <p className="hero__subtitle">Safari を、自分の使いやすい形に。</p>
          <Link className="button button--secondary button--lg" to="/docs/intro">使い方を見る</Link>
        </div>
      </header>
      <main className="container margin-top--xl margin-bottom--xl">
        <div className="row">
          <section className="col col--4 margin-bottom--lg">
            <Heading as="h2">要素を非表示に</Heading>
            <p>Web ページ内の項目を選択して、非表示にできます。</p>
            <Link to="/docs/hide-elements">非表示のガイド</Link>
          </section>
          <section className="col col--4 margin-bottom--lg">
            <Heading as="h2">ショートカット</Heading>
            <p>リンクやボタンへのショートカットを作成できます。</p>
            <Link to="/docs/shortcuts">ショートカットのガイド</Link>
          </section>
          <section className="col col--4 margin-bottom--lg">
            <Heading as="h2">困ったときは</Heading>
            <p>使い方の確認や、お問い合わせについてはこちら。</p>
            <Link to="/support">サポートを見る</Link>
          </section>
        </div>
      </main>
    </Layout>
  );
}
