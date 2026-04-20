import {
  projectStats,
  motherStories,
  projectPhases,
} from '../data/projectContent.js';
import './Project.css';

const storyColor = {
  madder: { bg: 'rgba(179, 58, 58, 0.06)', accent: '#B33A3A' },
  indigo: { bg: 'rgba(58, 95, 125, 0.06)', accent: '#3A5F7D' },
  earth: { bg: 'rgba(139, 111, 71, 0.06)', accent: '#8B6F47' },
};

export default function Project() {
  return (
    <>
      <section className="page-hero page-hero--project">
        <div className="container">
          <span className="eyebrow">公益项目</span>
          <h1>非遗赋能 · 逐梦鹏城</h1>
          <p>
            来深建设者手染技能提升计划——
            <br />
            让非遗技艺成为她们的第二份职业，让每一块染布讲述两个故事：
            <br />
            <strong>一个关于千年色彩，一个关于新市民在这座城市的温暖扎根。</strong>
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="section project-stats-section">
        <div className="container">
          <div className="project-stats">
            {projectStats.map((s) => (
              <div key={s.label} className="project-stat">
                <div className="project-stat__value">{s.value}</div>
                <div className="project-stat__label">{s.label}</div>
                <small>{s.desc}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">她们的故事</span>
            <h2>每一位妈妈，都是一段色彩</h2>
            <p className="lead">
              从受助者到传授者，这是身份的转变，也是一次生命力的复苏
            </p>
          </div>

          <div className="stories">
            {motherStories.map((s) => (
              <article
                key={s.name}
                className="story"
                style={{
                  '--story-bg': storyColor[s.tag].bg,
                  '--story-accent': storyColor[s.tag].accent,
                }}
              >
                <div className="story__quote-mark">"</div>
                <div className="story__name">
                  <h3>{s.name}</h3>
                  <small>{s.role}</small>
                </div>
                <blockquote className="story__quote">{s.quote}</blockquote>
                <div className="story__tag">{s.highlight}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">培养路径</span>
            <h2>从零基础到种子讲师的四个阶段</h2>
          </div>

          <div className="phases">
            {projectPhases.map((p, i) => (
              <div key={p.phase} className="phase">
                <div className="phase__connector">
                  <span>{i + 1}</span>
                </div>
                <div className="phase__card">
                  <div className="phase__head">
                    <span className="phase__label">{p.phase}</span>
                    <span className="phase__time">{p.time}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section project-values">
        <div className="container">
          <div className="values-grid">
            <div className="value-card">
              <div className="value-card__icon">🌿</div>
              <h3>文化传承</h3>
              <p>让草木染从博物馆中走入社区生活，让下一代在染缸边理解"非遗"二字。</p>
            </div>
            <div className="value-card">
              <div className="value-card__icon">♻️</div>
              <h3>循环再生</h3>
              <p>与本地纺织企业合作回收边角料，每一匹布都获得第二次生命。</p>
            </div>
            <div className="value-card">
              <div className="value-card__icon">👩</div>
              <h3>她力量赋能</h3>
              <p>培训来深妈妈成为独立讲师，获得再就业机会与社会认同。</p>
            </div>
            <div className="value-card">
              <div className="value-card__icon">🤝</div>
              <h3>社群连接</h3>
              <p>用一缸染液，把企业、社区、学校、家庭、志愿者连在一起。</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
