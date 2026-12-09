import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          小伙伴淘客招商管理系统
        </Heading>
        <p className={styles.heroSubtitle}>
          专业的淘客招商管理解决方案，助力高效运营
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/taokezhaoshang/dashboard">
            快速开始
          </Link>
          <Link
            className={clsx('button button--outline button--lg', styles.heroButton)}
            to="/docs/intro">
            了解更多
          </Link>
        </div>
      </div>
    </header>
  );
}

function StatsSection() {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className="row">
          <div className={clsx('col col--4')}>
            <div className={styles.statItem}>
              <Heading as="h3" className={styles.statNumber}>10+</Heading>
              <p className={styles.statLabel}>核心功能模块</p>
            </div>
          </div>
          <div className={clsx('col col--4')}>
            <div className={styles.statItem}>
              <Heading as="h3" className={styles.statNumber}>100+</Heading>
              <p className={styles.statLabel}>详细功能点</p>
            </div>
          </div>
          <div className={clsx('col col--4')}>
            <div className={styles.statItem}>
              <Heading as="h3" className={styles.statNumber}>24/7</Heading>
              <p className={styles.statLabel}>持续更新维护</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickLinks() {
  return (
    <section className={styles.quickLinks}>
      <div className="container">
        <Heading as="h2" className="text--center">快速导航</Heading>
        <div className="row">
          <div className={clsx('col col--3')}>
            <Link className={styles.quickLink} to="/docs/taokezhaoshang/dashboard">
              <span className={styles.quickLinkIcon}>📊</span>
              <span>控制台</span>
            </Link>
          </div>
          <div className={clsx('col col--3')}>
            <Link className={styles.quickLink} to="/docs/taokezhaoshang/activity/campaign">
              <span className={styles.quickLinkIcon}>🎯</span>
              <span>活动管理</span>
            </Link>
          </div>
          <div className={clsx('col col--3')}>
            <Link className={styles.quickLink} to="/docs/taokezhaoshang/seller/info">
              <span className={styles.quickLinkIcon}>🏪</span>
              <span>商家管理</span>
            </Link>
          </div>
          <div className={clsx('col col--3')}>
            <Link className={styles.quickLink} to="/docs/taokezhaoshang/changelog/">
              <span className={styles.quickLinkIcon}>📝</span>
              <span>更新日志</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="首页"
      description="淘客招商管理系统 - 专业的淘客招商管理解决方案">
      <HomepageHeader />
      <main>
        <StatsSection />
        <HomepageFeatures />
        <QuickLinks />
      </main>
    </Layout>
  );
}
