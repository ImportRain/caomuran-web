import { useEffect, useState } from 'react';
import './IntroSplash.css';

/**
 * 入场动画组件（背景图版）
 * 阶段：
 *   idle    - 静态背景图 + 云雾飘动 + 中央文案 + 按钮
 *   fade    - 用户点击后，整体淡出
 *   done    - 动画结束，通知父组件卸载
 */
export default function IntroSplash({ onFinish }) {
  const [phase, setPhase] = useState('idle');

  const handleEnter = () => {
    if (phase !== 'idle') return;
    setPhase('fade');
  };

  const handleSkip = () => {
    onFinish?.();
  };

  useEffect(() => {
    if (phase === 'fade') {
      const t = setTimeout(() => {
        setPhase('done');
        onFinish?.();
      }, 900);
      return () => clearTimeout(t);
    }
  }, [phase, onFinish]);

  if (phase === 'done') return null;

  return (
    <div className={`intro intro--${phase}`}>
      {/* 背景图 */}
      <div className="intro__bg" aria-hidden="true" />

      {/* 云雾层（保留飘动） */}
      <div className="intro__mist">
        <div className="intro__mist-layer intro__mist-layer--1" />
        <div className="intro__mist-layer intro__mist-layer--2" />
        <div className="intro__mist-layer intro__mist-layer--3" />
      </div>

      {/* 中央文案 + 按钮 */}
      <div className="intro__center">
        <h1 className="intro__title">
          <span className="intro__title-main">欢迎来到草木染的世界</span>
          <span className="intro__title-sub">Welcome to the World of Plant Dyeing</span>
        </h1>
        <button
          type="button"
          className="intro__enter-btn"
          onClick={handleEnter}
          aria-label="点击进入首页"
        >
          <span className="intro__enter-btn-text">点击进入</span>
          <span className="intro__enter-btn-arrow">→</span>
          <span className="intro__enter-btn-ripple" aria-hidden="true" />
        </button>
        <div className="intro__hint">以草木为笔 · 以岁月为墨</div>
      </div>

      {/* 右上角跳过 */}
      <button
        type="button"
        className="intro__skip"
        onClick={handleSkip}
        aria-label="跳过动画"
      >
        跳过 →
      </button>
    </div>
  );
}
