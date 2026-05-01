import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const features = [
  {
    filename: 'whoami.md',
    description: 'for individuals. publish your skills, status, and links in one file that lives in your GitHub profile repo.',
    link: '/spec/whoami',
    linkLabel: 'read the spec',
  },
  {
    filename: 'whois.md',
    description: 'for organizations. declare who you are, what you build, and whether you are hiring -- in your own repo.',
    link: '/spec/whois',
    linkLabel: 'read the spec',
  },
  {
    filename: 'whatis.md',
    description: 'for projects. document what your project is, its status, license, and who maintains it.',
    link: '/spec/whatis',
    linkLabel: 'read the spec',
  },
];

export default function HomepageFeatures(): React.JSX.Element {
  return (
    <div className={styles.features}>
      {features.map((f) => (
        <div key={f.filename} className={styles.featureCard}>
          <Link to={f.link}>
            <span className={styles.featureFilename}>{f.filename}</span>
            <p className={styles.featureDesc}>{f.description}</p>
            <span className={styles.featureLink}>{f.linkLabel} &rarr;</span>
          </Link>
        </div>
      ))}
    </div>
  );
}
