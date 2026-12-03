import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, Moon, Sun } from 'lucide-react';
import {
  BACKGROUND_DATA,
  FLAGSHIP_PROJECTS,
  MORE_WORKS,
  PROFILE,
  type Locale,
} from './data/portfolio';
import { ProjectSpecimen } from './components/ProjectSpecimen';
import { DshInteractiveStage } from './components/DshInteractiveStage';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-CN';
  const saved = window.localStorage.getItem('mz-locale');
  if (saved === 'zh-CN' || saved === 'en') return saved;
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
}

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('mz-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isZh = locale === 'zh-CN';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = isZh
      ? '张梓浚 · Mark Zhang — AI 系统与 Agent 工程作品集'
      : 'Mark Zhang · 张梓浚 — AI Systems & Agent Engineering';
    window.localStorage.setItem('mz-locale', locale);
  }, [locale, isZh]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('mz-theme', theme);
  }, [theme]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div>
      {/* Sticky Editorial Masthead */}
      <header className="masthead">
        <div className="masthead-inner">
          <a href="#top" className="brand-lockup">
            <span className="brand-name">{PROFILE.name[locale]}</span>
            <span className="brand-handle">
              {PROFILE.subName[locale]} · {PROFILE.handle}
            </span>
          </a>

          <div className="masthead-nav">
            <nav className="nav-links" aria-label="Primary Navigation">
              <a href="#works" className="nav-link">
                {PROFILE.nav.works[locale]}
              </a>
              <a href="#ecosystem" className="nav-link">
                {PROFILE.nav.ecosystem[locale]}
              </a>
              <a href="#more" className="nav-link">
                {PROFILE.nav.more[locale]}
              </a>
              <a href="#background" className="nav-link">
                {PROFILE.nav.about[locale]}
              </a>
            </nav>

            <div className="masthead-controls">
              <button
                type="button"
                className="control-pill"
                onClick={() => setLocale(isZh ? 'en' : 'zh-CN')}
                aria-label={isZh ? 'Switch to English' : '切换为中文'}
              >
                <span>{isZh ? 'EN' : '中文'}</span>
              </button>
              <button
                type="button"
                className="control-pill"
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              >
                {theme === 'light' ? <Moon size={13} /> : <Sun size={13} />}
                <span>{theme === 'light' ? (isZh ? '深色' : 'Dark') : isZh ? '浅色' : 'Light'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="editorial-shell">
        {/* Hero */}
        <section className="hero">
          <div className="hero-kicker">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span className="status-dot" />
              <span>{PROFILE.hero.kicker[locale]}</span>
            </span>
          </div>

          <div className="hero-grid">
            <div>
              <h1 className="hero-title">
                {PROFILE.hero.titlePrefix[locale]}
                <em>{PROFILE.hero.titleEmphasis[locale]}</em>
                {PROFILE.hero.titleSuffix[locale]}
              </h1>
              <p className="hero-lead">{PROFILE.hero.lead[locale]}</p>

              <div className="hero-actions">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <Github size={15} />
                  <span>{PROFILE.hero.ctaPrimary[locale]}</span>
                  <ArrowUpRight size={14} />
                </a>

                <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                  <Mail size={15} />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-secondary"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>
                    {copiedEmail
                      ? PROFILE.hero.copyEmailToast[locale]
                      : isZh
                        ? '复制邮箱'
                        : 'Copy'}
                  </span>
                </button>
              </div>
            </div>

            <div className="hero-meta-col">
              {PROFILE.hero.meta.map((item) => (
                <div key={item.label.en} className="meta-row">
                  <span className="meta-label">{item.label[locale]}</span>
                  <span className="meta-value">{item.value[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 / Flagship Projects */}
        <section id="works" className="editorial-section">
          <div className="section-header">
            <div className="section-index">01 / {isZh ? '精选代表作' : 'Selected Works'}</div>
            <div>
              <div className="section-heading-wrap">
                <h2 className="section-title">
                  {isZh ? '核心系统与独立作品' : 'Flagship Systems & Shipped Products'}
                </h2>
              </div>
              <p className="section-subtitle">
                {isZh
                  ? '覆盖本地优先桌面软件、零上下文 Agent 评测实验室、信源核验移动应用与量化分析平台。右侧面板支持交互切换架构与实机视图。'
                  : 'Spanning local-first desktop studios, zero-context agent QA labs, source-verified mobile software, and quantitative analytics. Use the right-hand tabs to inspect architectures and captures.'}
              </p>
            </div>
          </div>

          <div className="flagship-list">
            {FLAGSHIP_PROJECTS.map((proj) => (
              <article key={proj.id} className="flagship-item">
                <div>
                  <div className="flagship-meta-top">
                    <span className="flagship-num">{proj.index}</span>
                    <span className={`badge-tag badge-${proj.badgeTone}`}>
                      {proj.badge[locale]}
                    </span>
                    <span className="badge-tag badge-neutral">{proj.versionOrNote[locale]}</span>
                  </div>

                  <h3 className="flagship-title">{proj.title[locale]}</h3>
                  <p className="flagship-tagline">{proj.tagline[locale]}</p>
                  <p className="flagship-summary">{proj.summary[locale]}</p>

                  <ul className="flagship-highlights">
                    {proj.highlights[locale].map((h) => (
                      <li key={h.lead}>
                        <strong>{h.lead}：</strong>
                        {h.body}
                      </li>
                    ))}
                  </ul>

                  <div className="tech-row">
                    {proj.tech.map((t) => (
                      <span key={t} className="tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="repo-links">
                    {proj.links.map((lk) => (
                      <a
                        key={lk.url}
                        href={lk.url}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link"
                      >
                        <span>{lk.label[locale]}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>

                <ProjectSpecimen id={proj.id} locale={locale} theme={theme} />
              </article>
            ))}
          </div>
        </section>

        {/* 02 / DeepSeek Harness Plugin Ecosystem */}
        <section id="ecosystem" className="editorial-section">
          <div className="section-header">
            <div className="section-index">02 / {isZh ? '插件矩阵' : 'Plugin Suite'}</div>
            <div>
              <h2 className="section-title">
                {isZh ? 'DeepSeek Harness 增强插件生态' : 'DeepSeek Harness Plugin Ecosystem'}
              </h2>
              <p className="section-subtitle">
                {isZh
                  ? '围绕多会话状态感知、上下文成本回执、零侵入高危审批解释与账户余额预测构建的四款无构建步骤插件——不重复造仪表盘，只在需要决策的时刻出现。'
                  : 'Four zero-build Cordis Web plugins addressing session awareness, context compaction & turn cost receipts, non-invasive approval safety, and balance runway projection.'}
              </p>
            </div>
          </div>

          <DshInteractiveStage locale={locale} />
        </section>

        {/* 03 / Additional Shipped Systems & Reusable Agent Skills */}
        <section id="more" className="editorial-section">
          <div className="section-header">
            <div className="section-index">03 / {isZh ? '工具与引擎' : 'Skills & Engines'}</div>
            <div>
              <h2 className="section-title">
                {isZh ? '可复用 Agent 技能与更多已交付系统' : 'Reusable Agent Skills & Additional Systems'}
              </h2>
              <p className="section-subtitle">
                {isZh
                  ? '从跨端 AI 漫剧创作 IDE、确定性金融计量研究后端，到沉淀自真实工程痛点的多语言排版与技术写作重构技能。'
                  : 'From a cross-platform AI comic-drama IDE and deterministic econometrics backend to reusable agent skills distilled from real UI and documentation pain points.'}
              </p>
            </div>
          </div>

          <div className="compact-grid">
            {MORE_WORKS.map((item) => (
              <article key={item.name} className="compact-entry">
                <div>
                  <div style={{ marginBottom: 6 }}>
                    <span className={`badge-tag badge-${item.badgeTone}`}>
                      {item.category[locale]}
                    </span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.summary[locale]}</p>
                </div>

                <div>
                  <div className="tech-row" style={{ marginBottom: 12 }}>
                    {item.tech.map((t) => (
                      <span key={t} className="tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                  >
                    <span>{isZh ? '访问仓库' : 'View Repository'}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 04 / Honors, Education & Engineering Principles */}
        <section id="background" className="editorial-section">
          <div className="two-col-editorial">
            <div className="section-index">
              04 / {isZh ? '履历与准则' : 'Background & Tenets'}
            </div>

            <div>
              <h2 className="section-title" style={{ marginBottom: 24 }}>
                {isZh ? '教育背景、赛事经历与工程方法论' : 'Education, Honors & Engineering Principles'}
              </h2>

              <div className="timeline-rows">
                {BACKGROUND_DATA.timeline.map((row) => (
                  <div key={row.title.en} className="timeline-row">
                    <div className="timeline-year">{row.period}</div>
                    <div>
                      <h3 className="timeline-title">{row.title[locale]}</h3>
                      <p className="timeline-detail">{row.detail[locale]}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="principles-strip">
                {BACKGROUND_DATA.principles.map((p) => (
                  <div key={p.title.en} className="principle-item">
                    <h4>{p.title[locale]}</h4>
                    <p>{p.body[locale]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="editorial-shell site-footer">
        <div>
          <span>
            © {new Date().getFullYear()} {PROFILE.name[locale]} ({PROFILE.subName[locale]}) ·{' '}
            {isZh ? '保留所有权利' : 'All rights reserved'}
          </span>
        </div>

        <div className="footer-links">
          <a href={`mailto:${PROFILE.email}`} className="editorial-link">
            <span>{PROFILE.email}</span>
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link"
          >
            <span>github.com/marksimZ</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
    </div>
  );
};
export default App;
