import { Link } from 'react-router-dom';
import { features, dyeMaterials } from '../data/cultureContent.js';
import { projectStats } from '../data/projectContent.js';
import './Home.css';

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__bg-gradient" />
          <div className="hero__bg-pattern" />
          <div className="hero__bg-circle hero__bg-circle--indigo" />
          <div className="hero__bg-circle hero__bg-circle--madder" />
          <div className="hero__bg-circle hero__bg-circle--plant" />
        </div>

        <div className="container hero__inner">
          <div className="hero__text">
            <span className="hero__eyebrow">非遗赋能 · 逐梦鹏城</span>
            <h1 className="hero__title">
              以<em>草木</em>为笔
              <br />
              以<em>岁月</em>为墨
            </h1>
            <p className="hero__lead">
              三千年植物染色技艺，在来深建设者的手中焕发新生。
              <br />
              这里是她们的故事，也是你走近非遗的第一步。
            </p>
            <div className="hero__cta">
              <Link to="/culture" className="btn btn-primary">
                走进草木染 →
              </Link>
              <Link to="/gallery" className="btn btn-ghost">
                浏览作品画廊
              </Link>
            </div>

            <div className="hero__ai-hint">
              <span className="hero__ai-dot" />
              右下角点击「草木染文化助手」，AI 将为你讲解、推荐方案、生成教案
            </div>
          </div>

          <div className="hero__visual">
            <div className="color-stack">
              {['#3A5F7D', '#6B8E4E', '#D9A441', '#B33A3A', '#8B6F47', '#5E3A5F'].map(
                (c, i) => (
                  <div
                    key={c}
                    className="color-stack__item"
                    style={{ background: c, animationDelay: `${i * 0.15}s` }}
                  >
                    <span>{['蓝', '绿', '黄', '红', '棕', '紫'][i]}</span>
                  </div>
                )
              )}
            </div>
            <div className="hero__visual-caption">
              <div>六色基础染谱</div>
              <small>均源自天然植物</small>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Features ===== */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">为什么是草木染</span>
            <h2>让一块布，承载文化、环保与温度</h2>
            <p className="lead">
              这不仅是一门手艺，更是一次文化传承、废料再生与公益赋能的三重实践
            </p>
          </div>
          <div className="feature-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div
                  className="feature-card__icon"
                  style={{ background: `${f.color}15`, color: f.color }}
                >
                  <span>{f.icon}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Stats ===== */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-section__wrap">
            <div className="stats-section__head">
              <span className="eyebrow">项目成果</span>
              <h2>用数字讲述我们走过的路</h2>
            </div>
            <div className="stats-grid">
              {projectStats.map((s) => (
                <div key={s.label} className="stat-item">
                  <div className="stat-item__value">{s.value}</div>
                  <div className="stat-item__label">{s.label}</div>
                  <div className="stat-item__desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Palette preview ===== */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">染材一瞥</span>
            <h2>六种植物，六段色彩</h2>
            <p className="lead">
              每一抹色彩都来自一株植物，藏着山野田间的温度
            </p>
          </div>
          <div className="palette-grid">
            {dyeMaterials.slice(0, 6).map((m) => (
              <div key={m.name} className="palette-card">
                <div className="palette-card__colors">
                  {m.colors.map((c) => (
                    <span key={c} style={{ background: c }} />
                  ))}
                </div>
                <div className="palette-card__body">
                  <h3>{m.name}</h3>
                  <small>{m.plant}</small>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="section-more">
            <Link to="/culture" className="btn btn-ghost">
              查看完整染材与工艺 →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== AI CTA ===== */}
      <section className="section ai-cta">
        <div className="container">
          <div className="ai-cta__panel">
            <div className="ai-cta__text">
              <span className="eyebrow">AI 智能助手</span>
              <h2>有问题，问"草木染文化助手"</h2>
              <p>
                无论是想了解工艺细节、为孩子设计一堂染色课、
                还是根据手头的染材推荐合适的颜色，
                点击右下角的悬浮按钮即可开始对话。
              </p>
              <ul className="ai-cta__list">
                <li>🧠 接入草木染专业知识库，准确回答历史与工艺问题</li>
                <li>📝 自动生成儿童 / 社区 / 外籍学员的定制教案</li>
                <li>🎨 根据你手上的染材和布料，推荐最佳染色方案</li>
                <li>🌐 支持中英文对话，服务多语种学员</li>
              </ul>
            </div>
            <div className="ai-cta__visual">
              <div className="chat-mockup">
                <div className="chat-mockup__head">
                  <span className="dot dot--madder" />
                  <span className="dot dot--gardenia" />
                  <span className="dot dot--plant" />
                  <em>草木染文化助手</em>
                </div>
                <div className="chat-mockup__body">
                  <div className="chat-bubble chat-bubble--me">
                    我手上有蓝靛和棉布，想给孩子做一堂 60 分钟的课，
                    能帮我出个教案吗？
                  </div>
                  <div className="chat-bubble chat-bubble--bot">
                    好的！这里为你定制一份"蓝靛扎染亲子课"大纲：
                    <br />
                    ① 导入（10分钟）：非遗小故事
                    <br />
                    ② 动手（35分钟）：捆扎 + 浸染 + 氧化
                    <br />
                    ③ 分享（15分钟）：作品故事墙
                    <br />
                    <small>* 需要完整版请在对话中回复"展开"</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
