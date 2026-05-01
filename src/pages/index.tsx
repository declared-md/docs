import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <h1 className={styles.heroTitle}>declared-md</h1>
        <p className={styles.heroTagline}>
          three markdown files. publish who you are, what your org does, what your project is. we index them.
        </p>
        <div className={styles.heroCta}>
          <Link className={styles.ctaPrimary} to="/getting-started/installation">
            get started
          </Link>
          <Link className={styles.ctaSecondary} to="/spec/overview">
            read the spec
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}
    >
      <HomepageHeader />
      <main>
        <div className={styles.container}>
          <HomepageFeatures />
          <div className={styles.philosophy}>
            <blockquote>
              <p>the file is the source of truth. the directory is just a view.</p>
            </blockquote>
            <p>
              declared-md files live in the subject&apos;s own GitHub repository.
              The subject controls the data. Any directory that indexes them is a derived view, not the source.
            </p>
          </div>
        </div>
      </main>
    </Layout>
  );
}
