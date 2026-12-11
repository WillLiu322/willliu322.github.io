import { ArrowUpRight } from 'lucide-react';
import {
  awards,
  homepageCopy,
  localePaths,
  type Locale,
} from './homepage-copy';
import { publications } from './publications';

const sectionIds = [
  'about',
  'experience',
  'publications',
  'education',
  'honors',
] as const;
const languageChoices = [
  ['中文', 'zh-CN'],
  ['English', 'en'],
] as const;

export function Homepage({ locale }: { locale: Locale }) {
  const chinese = locale === 'zh-CN';
  const t = homepageCopy[locale];
  const [hkust, centralSouth, northeastern, dalian] = t.institutions;
  const [researchHeading, paperHeading, educationHeading, awardHeading] =
    t.headings;
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <div className="academic-page" id="top">
        <header className="page-header">
          <nav className="section-nav" aria-label={t.sectionNav}>
            {sectionIds.map((id, i) => (
              <a key={id} href={`#${id}`}>
                {t.nav[i]}
              </a>
            ))}
          </nav>
          <nav className="language-switch" aria-label={t.languageNav}>
            {languageChoices.map(([label, language]) => (
              <a
                key={language}
                href={localePaths[language]}
                lang={language}
                hrefLang={language}
                aria-current={language === locale ? 'page' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
        </header>
        <main id="main" className="academic-content">
          <section
            className="profile-intro"
            id="about"
            aria-labelledby="profile-name"
          >
            <div className="profile-media">
              <img
                className="profile-photo"
                src="/images/wei-liu.png"
                width="1531"
                height="2041"
                alt={t.name}
                fetchPriority="high"
              />
              <div className="profile-links" id="contact">
                <a href="mailto:weil@hkust-gz.edu.cn">{t.email}</a>
                <a
                  href={`https://scholar.google.com/citations?user=NL42oisAAAAJ&hl=${locale}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.scholar}
                </a>
                <a
                  href="https://github.com/WillLiu322"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
            <div className="profile-bio">
              <h1 id="profile-name">
                {t.name}{' '}
                <span lang={chinese ? 'en' : 'zh-CN'}>{t.alternateName}</span>
              </h1>
              {chinese ? <ChineseBio /> : <EnglishBio />}
            </div>
          </section>
          <section id="experience">
            <h2>{researchHeading}</h2>
            <article className="experience">
              <div className="entry-heading">
                <h3>{hkust}</h3>
              </div>
              <p className="entry-role">{t.currentRole}</p>
              <div className="research-projects">
                {t.projects.map(([title, dates]) => (
                  <div className="entry-heading" key={title}>
                    <h4>{title}</h4>
                    <span>{dates}</span>
                  </div>
                ))}
              </div>
            </article>
            <article className="experience">
              <div className="entry-heading">
                <h3>{centralSouth}</h3>
                <span>{t.centralSouthDates}</span>
              </div>
              <p className="entry-role">{t.researchAssistant}</p>
            </article>
          </section>
          <section id="publications">
            <div className="heading-row">
              <h2>{paperHeading}</h2>
              <span>{t.paperCount(publications.length)}</span>
            </div>
            <div className="papers">
              {publications.map((paper) => {
                const title = chinese ? paper.titleZh : paper.title;
                return (
                  <article className="paper" key={paper.url}>
                    <div className="paper-visual">
                      <img
                        src={paper.image?.src ?? '/images/paper-blank.svg'}
                        alt={
                          (chinese ? paper.image?.altZh : paper.image?.alt) ??
                          ''
                        }
                        className={
                          paper.image ? undefined : 'paper-placeholder'
                        }
                        width="320"
                        height="180"
                        loading="lazy"
                      />
                      <span className="venue-label" lang="en">
                        {paper.tag} <span>{paper.year}</span>
                      </span>
                    </div>
                    <div className="paper-body">
                      <h3>
                        <ExternalLink href={paper.url}>{title}</ExternalLink>
                      </h3>
                      <p className="paper-authors" lang="en">
                        {paper.authors.split('Wei Liu').map((part, i) => (
                          <span key={i}>
                            {i > 0 && <strong>Wei Liu</strong>}
                            {part}
                          </span>
                        ))}
                      </p>
                      <p className="paper-venue" lang="en">
                        {paper.venue}
                      </p>
                      <p className="paper-details">
                        {chinese ? paper.detailsZh : paper.details}
                      </p>
                      <div className="paper-actions">
                        <a
                          className="paper-button"
                          href={paper.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${t.publisherPage} · ${title}`}
                        >
                          {t.paper}{' '}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <section id="education">
            <h2>{educationHeading}</h2>
            {[hkust, northeastern, dalian].map((school, i) => {
              const [dates, description] = t.education[i];
              return (
                <article className="education" key={school}>
                  <div className="entry-heading">
                    <h3>{school}</h3>
                    <span>{dates}</span>
                  </div>
                  <p>{description}</p>
                </article>
              );
            })}
          </section>
          <section id="honors">
            <h2>{awardHeading}</h2>
            <ul className="honors-list">
              {awards.map(([en, zh, years]) => (
                <li key={en}>
                  <span>{chinese ? zh : en}</span>
                  <span className="honor-years">{years}</span>
                </li>
              ))}
            </ul>
          </section>
          <footer>
            <span>© 2026 {t.name}</span>
            <a href="#top">{t.backToTop}</a>
          </footer>
        </main>
      </div>
    </>
  );
}

const hkustUrl = 'https://www.hkust-gz.edu.cn/';
const liangUrl = 'https://junweiliang.me/';
const northeasternUrl = 'https://www.neu.edu.cn/';
const gaoUrl = 'https://graduate.neuq.edu.cn/info/1136/3299.htm';
const guoUrl = 'https://graduate.neuq.edu.cn/info/1402/5316.htm';

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function EnglishBio() {
  return (
    <>
      <p>
        I expect to begin a PhD in Artificial Intelligence at{' '}
        <ExternalLink href={hkustUrl}>
          The Hong Kong University of Science and Technology (Guangzhou)
        </ExternalLink>{' '}
        in January 2027 under the supervision of{' '}
        <ExternalLink href={liangUrl}>Prof. Junwei Liang</ExternalLink>. I have
        been a research assistant there since August 2026.
      </p>
      <p>
        I received my master’s degree in Control Engineering from{' '}
        <ExternalLink href={northeasternUrl}>
          Northeastern University
        </ExternalLink>{' '}
        in June 2026, advised by{' '}
        <ExternalLink href={gaoUrl}>Prof. Zhenyu Gao</ExternalLink> and{' '}
        <ExternalLink href={guoUrl}>Prof. Ge Guo</ExternalLink>.
      </p>
    </>
  );
}

function ChineseBio() {
  return (
    <>
      <p>
        我预计于 2027 年 1 月入学
        <ExternalLink href={hkustUrl}>香港科技大学（广州）</ExternalLink>
        ，攻读人工智能博士学位，导师为
        <ExternalLink href={liangUrl}>梁俊卫教授</ExternalLink>
        。我自 2026 年 8 月起在该校担任研究助理。
      </p>
      <p>
        我于 2026 年 6 月获得
        <ExternalLink href={northeasternUrl}>东北大学</ExternalLink>
        控制工程硕士学位，导师为
        <ExternalLink href={gaoUrl}>高振宇老师</ExternalLink>和
        <ExternalLink href={guoUrl}>郭戈教授</ExternalLink>。
      </p>
    </>
  );
}
