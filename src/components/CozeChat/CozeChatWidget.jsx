import { useEffect, useRef, useState } from 'react';
import './CozeChatWidget.css';

/**
 * Coze Chat SDK 浮窗组件（自定义布谷头像按钮版）
 *
 * 功能：
 * 1. 关闭 Coze SDK 默认悬浮球（asstBtn.isNeed = false），改为自定义布谷头像按钮
 * 2. 对话框打开时，用 MutationObserver 定位 Coze iframe 的位置，
 *    在其标题栏左侧章鱼 logo 位置浮一个布谷头像覆盖层，
 *    作为 "Bot 头像还未在 Coze 平台更新" 时的兜底方案。
 */
export default function CozeChatWidget() {
  const initializedRef = useRef(false);
  const sdkInstanceRef = useRef(null);
  const observerRef = useRef(null);
  const rafRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [maskStyle, setMaskStyle] = useState(null);

  // ============ SDK 初始化 ============
  useEffect(() => {
    if (initializedRef.current) return;

    const botId = import.meta.env.VITE_COZE_BOT_ID;
    const token = import.meta.env.VITE_COZE_TOKEN;

    if (!botId || !token || botId === '你的BotID' || token === '你的PAT令牌') {
      // eslint-disable-next-line no-console
      console.warn(
        '[CozeChatWidget] 未检测到有效的 VITE_COZE_BOT_ID / VITE_COZE_TOKEN，' +
          '浮窗未启动。请复制 .env.local.example 为 .env.local 并填入配置后重启 dev server。'
      );
      return;
    }

    const tryInit = (retry = 0) => {
      if (typeof window === 'undefined') return;
      const CozeWebSDK = window.CozeWebSDK;

      if (!CozeWebSDK || !CozeWebSDK.WebChatClient) {
        if (retry < 20) {
          setTimeout(() => tryInit(retry + 1), 200);
        } else {
          // eslint-disable-next-line no-console
          console.error(
            '[CozeChatWidget] CozeWebSDK 未就绪，请检查 index.html 的 SDK <script> 是否正常加载'
          );
        }
        return;
      }

      try {
        const instance = new CozeWebSDK.WebChatClient({
          config: { bot_id: botId },
          auth: {
            type: 'token',
            token,
            onRefreshToken: () => token,
          },
          userInfo: {
            id: 'visitor_' + Math.random().toString(36).slice(2, 8),
            url: '',
            nickname: '访客',
          },
          componentProps: {
            title: '草木染文化助手 · 布谷',
          },
          ui: {
            base: {
              layout: 'pc',
              lang: 'zh-CN',
              zIndex: 999,
            },
            asstBtn: { isNeed: false },
            header: {
              isShow: true,
              isNeedClose: true,
            },
          },
        });

        sdkInstanceRef.current = instance;
        initializedRef.current = true;
        setReady(true);
        // eslint-disable-next-line no-console
        console.log('[CozeChatWidget] SDK 初始化成功');
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[CozeChatWidget] 初始化失败：', err);
      }
    };

    tryInit();
  }, []);

  // ============ iframe 位置监听（更新头像覆盖层位置）============
  useEffect(() => {
    if (!open) {
      setMaskStyle(null);
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const findIframe = () =>
      // 只找 coze 相关的 iframe，避免误选到别的
      Array.from(document.querySelectorAll('iframe')).find((f) =>
        (f.src || '').includes('coze')
      );

    // 更新覆盖层位置（贴在 iframe 标题栏左侧章鱼位置）
    const updatePosition = () => {
      const iframe = findIframe();
      if (!iframe) {
        setMaskStyle(null);
        return;
      }
      const rect = iframe.getBoundingClientRect();
      if (rect.width < 50 || rect.height < 50) {
        // iframe 尚未完全渲染
        setMaskStyle(null);
        return;
      }

      // Coze 标题栏章鱼 logo 位置（基于 SDK 实际渲染经验值）
      // 标题栏高度约 52px，头像约 28px 直径，左边距 14px，上边距约 12px
      setMaskStyle({
        position: 'fixed',
        left: `${rect.left + 14}px`,
        top: `${rect.top + 12}px`,
        width: '28px',
        height: '28px',
        zIndex: 1000, // 高于 Coze 的 999
        pointerEvents: 'none',
      });
    };

    // 首次计算 + 之后跟踪
    updatePosition();

    // 观察 body 子元素变化（iframe 插入/移除/调整）
    const observer = new MutationObserver(() => updatePosition());
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class'],
    });
    observerRef.current = observer;

    // 额外在窗口变化时更新
    const onWin = () => updatePosition();
    window.addEventListener('resize', onWin);
    window.addEventListener('scroll', onWin, { passive: true });

    // 滚动动画场景用 rAF 轮询一下（1 秒内做 20 次兜底）
    let tick = 0;
    const loop = () => {
      updatePosition();
      tick++;
      if (tick < 30) rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onWin);
      window.removeEventListener('scroll', onWin);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [open]);

  // ============ 切换 ============
  const toggleChat = () => {
    const inst = sdkInstanceRef.current;
    if (!inst) return;
    try {
      if (open) {
        if (typeof inst.hideChatBot === 'function') inst.hideChatBot();
        setOpen(false);
      } else {
        if (typeof inst.showChatBot === 'function') inst.showChatBot();
        setOpen(true);
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[CozeChatWidget] 切换对话失败：', err);
    }
  };

  if (!ready) return null;

  return (
    <>
      {/* 布谷头像按钮（右下角） */}
      <button
        type="button"
        className={`bugu-fab ${open ? 'is-open' : ''}`}
        onClick={toggleChat}
        aria-label="打开草木染文化助手"
      >
        <span className="bugu-fab__ring" aria-hidden="true" />
        <img
          src="/images/bugu-avatar.png"
          alt="布谷"
          className="bugu-fab__img"
        />
        <span className="bugu-fab__tooltip">点我聊聊草木染 🌿</span>
        <span className="bugu-fab__dot" aria-hidden="true" />
      </button>

      {/* 对话框打开时，覆盖章鱼 logo 的布谷徽章 */}
      {maskStyle && (
        <div className="bugu-header-mask" style={maskStyle} aria-hidden="true">
          <img src="/images/bugu-avatar.png" alt="" />
        </div>
      )}
    </>
  );
}
