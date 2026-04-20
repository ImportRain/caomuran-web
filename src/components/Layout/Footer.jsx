import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col footer__col--brand">
          <div className="footer__brand">草木有染</div>
          <p className="footer__slogan">
            以草木为笔，以岁月为墨
            <br />
            传承千年植物染色技艺
          </p>
          <div className="footer__tags">
            <span>#非遗传承</span>
            <span>#植物染色</span>
            <span>#公益赋能</span>
          </div>
        </div>

        <div className="footer__col">
          <h4>页面导航</h4>
          <ul>
            <li><Link to="/">首页</Link></li>
            <li><Link to="/culture">草木染文化</Link></li>
            <li><Link to="/gallery">作品画廊</Link></li>
            <li><Link to="/project">公益项目</Link></li>
            <li><Link to="/about">关于我们</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>合作伙伴</h4>
          <ul>
            <li>非遗赋能·逐梦鹏城</li>
            <li>深圳社区文化中心</li>
            <li>Coze 智能体平台</li>
            <li>纺织企业边角料联盟</li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>联系我们</h4>
          <ul>
            <li>📧 hello@caomuran.org</li>
            <li>📍 深圳市·来深建设者之家</li>
            <li>💬 点击右下角智能助手咨询</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} 草木有染 · 非遗草木染文化平台</span>
        </div>
      </div>
    </footer>
  );
}
