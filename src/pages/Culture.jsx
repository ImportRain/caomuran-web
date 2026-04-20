import { useEffect, useRef, useState } from 'react';
import {
  timelineEvents,
  dyeMaterials,
  processSteps,
} from '../data/cultureContent.js';
import './Culture.css';

export default function Culture() {
  // ===== 工艺流程 - 点击切换（无自动播放） =====
  const [activeStep, setActiveStep] = useState(0);
  const trackRef = useRef(null);
  // 标记用户是否已与工艺流程交互过（避免首次渲染触发滚动跳转）
  const hasInteractedRef = useRef(false);

  // 活跃步骤变化时：仅在"轨道容器内部"横向滚动，不滚动整页
  useEffect(() => {
    // 未交互过（首次渲染）直接跳过，避免把整页滚下去
    if (!hasInteractedRef.current) return;

    const track = trackRef.current;
    if (!track) return;
    const card = track.children[activeStep];
    if (!card) return;

    // 手动计算横向滚动位置，让目标卡片在轨道容器水平居中
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    const trackCenter = track.clientWidth / 2;
    track.scrollTo({
      left: cardCenter - trackCenter,
      behavior: 'smooth',
    });
  }, [activeStep]);

  const handleStepClick = (idx) => {
    hasInteractedRef.current = true;
    setActiveStep(idx);
  };

  return (
    <>
      {/* Page hero */}
      <section className="page-hero page-hero--culture">
        <div className="container">
          <span className="eyebrow">草木染文化</span>
          <h1>三千年色彩的回响</h1>
          <p>
            从《诗经》中的"绿兮衣兮"到非遗名录里的扎染、蜡染、蓝印花布，
            <br />
            草木染用最温柔的方式，记录着中国人对自然与色彩的理解。
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">历史时间线</span>
            <h2>一部中国色彩简史</h2>
          </div>

          <div className="timeline">
            {timelineEvents.map((ev, idx) => (
              <div
                key={ev.era}
                className={`timeline__item ${idx % 2 === 0 ? 'is-left' : 'is-right'}`}
              >
                <div className="timeline__dot" />
                <div className="timeline__card">
                  <div className="timeline__card-media">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="timeline__card-body">
                    <div className="timeline__era">{ev.era}</div>
                    <div className="timeline__year">{ev.year}</div>
                    <h3>{ev.title}</h3>
                    <p>{ev.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dye materials */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">六大基础染材</span>
            <h2>每一抹色彩，都有一株植物的名字</h2>
            <p className="lead">
              想知道用什么染出自己期望的颜色？点击右下角 AI 助手询问更多染材组合
            </p>
          </div>

          <div className="material-grid">
            {dyeMaterials.map((m) => (
              <div key={m.name} className="material-card">
                <div className="material-card__swatch">
                  {m.colors.map((c, i) => (
                    <div
                      key={c}
                      className="material-card__color"
                      style={{ background: c, width: `${100 - i * 8}%` }}
                    />
                  ))}
                </div>
                <div className="material-card__body">
                  <div className="material-card__head">
                    <h3>{m.name}</h3>
                    <span className="material-card__plant">{m.plant}</span>
                  </div>
                  <p>{m.desc}</p>
                  <div className="material-card__tip">
                    <span>讲师提示</span>
                    {m.tip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process - 点击切换时间轴 */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">基础工艺流程</span>
            <h2>六步，从一匹白布到一段色彩</h2>
            <p className="lead">
              点击下方任意步骤，查看对应的工艺详情
            </p>
          </div>

          {/* 大图展示区 */}
          <div className="process-stage">
            <div className="process-stage__indicator">
              <span className="process-stage__no">{processSteps[activeStep].no}</span>
              <div className="process-stage__meta">
                <h3>{processSteps[activeStep].name}</h3>
                <p>{processSteps[activeStep].desc}</p>
              </div>
            </div>
            <div className="process-stage__media">
              {processSteps.map((s, i) => (
                <img
                  key={s.no}
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  className={`process-stage__img ${i === activeStep ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* 进度指示条（无播放按钮） */}
          <div className="process-control">
            <div className="process-control__progress">
              <div
                className="process-control__bar"
                style={{ width: `${((activeStep + 1) / processSteps.length) * 100}%` }}
              />
            </div>
            <div className="process-control__counter">
              {String(activeStep + 1).padStart(2, '0')} / {String(processSteps.length).padStart(2, '0')}
            </div>
          </div>

          {/* 横向滚动缩略图时间轴 */}
          <div className="process-track-wrap">
            <div className="process-track" ref={trackRef}>
              {processSteps.map((s, i) => (
                <button
                  key={s.no}
                  type="button"
                  className={`process-card ${i === activeStep ? 'is-active' : ''}`}
                  onClick={() => handleStepClick(i)}
                >
                  <div className="process-card__thumb">
                    <img src={s.image} alt={s.name} loading="lazy" />
                  </div>
                  <div className="process-card__text">
                    <span className="process-card__no">{s.no}</span>
                    <h4>{s.name}</h4>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="process-tip">
            <strong>🔐 安全提示</strong>
            所有操作涉及热水与染液，请在通风环境下佩戴手套与围裙进行。
            儿童课堂须由经认证的种子讲师全程陪同。
          </div>
        </div>
      </section>
    </>
  );
}
