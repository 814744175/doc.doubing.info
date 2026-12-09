import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: '活动管理',
    icon: '🎯',
    description: (
      <>
        全面的活动管理功能，支持活动创建、审核、复制、员工分配等全流程管理，
        让活动运营更加高效便捷。
      </>
    ),
    link: '/docs/taokezhaoshang/activity/campaign',
  },
  {
    title: '商品管理',
    icon: '📦',
    description: (
      <>
        智能化的商品管理系统，支持商品列表、商品审核、商品分类等功能，
        帮助您快速管理海量商品信息。
      </>
    ),
    link: '/docs/taokezhaoshang/goods/',
  },
  {
    title: '商家管理',
    icon: '🏪',
    description: (
      <>
        完整的商家管理模块，包含商家信息、合作记录、商家筛选等功能，
        轻松维护商家关系。
      </>
    ),
    link: '/docs/taokezhaoshang/seller/info',
  },
  {
    title: '订单管理',
    icon: '📋',
    description: (
      <>
        强大的订单处理系统，支持订单查询、订单跟踪、订单统计等功能，
        让订单管理更加简单高效。
      </>
    ),
    link: '/docs/taokezhaoshang/releaseorder/',
  },
  {
    title: '绩效管理',
    icon: '📊',
    description: (
      <>
        全面的绩效考核体系，支持员工绩效、团队绩效、PK管理等，
        激发团队潜能，提升工作效率。
      </>
    ),
    link: '/docs/taokezhaoshang/performance/',
  },
  {
    title: '权限管理',
    icon: '🔐',
    description: (
      <>
        灵活的权限配置系统，支持多角色、多权限组管理，
        保障数据安全，实现精细化权限控制。
      </>
    ),
    link: '/docs/taokezhaoshang/auth/',
  },
];

function Feature({title, icon, description, link}) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.featureCard}>
        <div className={styles.featureIcon}>{icon}</div>
        <div className="text--center padding-horiz--md">
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
          <Link className="button button--primary button--sm" to={link}>
            查看文档 →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
