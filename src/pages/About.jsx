import './About.css';

const partners = [
  '深圳市非遗保护中心',
  '来深建设者之家',
  '深圳社区文化发展基金会',
  '多家本地纺织企业（边角料回收）',
  '社区街道办联盟',
  'Coze 智能体平台',
];

const faqs = [
  {
    q: '我是零基础，可以参加吗？',
    a: '当然可以。项目专为零基础来深建设者设计，完整课程共 50 课时，循序渐进，我们的讲师都曾是"零基础"学员。',
  },
  {
    q: '成为种子讲师后有报酬吗？',
    a: '是的。完成认证的种子讲师由项目方匹配社区课堂、企业非遗活动等授课机会，获得相应劳务报酬。',
  },
  {
    q: '我的孩子特殊情况，能一起参加吗？',
    a: '项目特别欢迎特殊儿童家庭。草木染课程对孩子感官友好，也鼓励妈妈带着孩子一起参与课堂。',
  },
  {
    q: '网站上的智能助手可以问哪些问题？',
    a: '它可以回答草木染历史、染材选择、工艺细节，也能为你生成定制教案、推荐染色方案。支持中英文对话。',
  },
];

export default function About() {
  return (
    <>
      <section className="page-hero page-hero--about">
        <div className="container">
          <span className="eyebrow">关于我们</span>
          <h1>用一缸染液，连接更多可能</h1>
          <p>
            我们是一群相信"传统文化 + 公益 + 技术"能够带来改变的人。
            如果你也想加入这场染色实验，欢迎与我们联系。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-card about-card--mission">
              <span className="eyebrow">我们的使命</span>
              <h2>让非遗成为一种生活方式</h2>
              <p>
                草木染不应是博物馆玻璃柜里的标本。我们希望把它带回厨房、社区、课堂，
                让每一个普通人都能亲手体验到传统色彩的温度，
                也让每一位来深建设者都能在深圳找到属于自己的色彩。
              </p>
              <ul>
                <li>💚 持续运营公益非遗课堂</li>
                <li>💜 支持来深妈妈的再就业</li>
                <li>💛 推动纺织废料的循环再生</li>
                <li>💙 用开源 AI 工具降低非遗传播门槛</li>
              </ul>
            </div>

            <div className="about-card about-card--contact">
              <span className="eyebrow">联系我们</span>
              <h2>期待与你的相遇</h2>
              <div className="contact-item">
                <strong>📧 邮箱</strong>
                <span>hello@caomuran.org</span>
              </div>
              <div className="contact-item">
                <strong>📍 活动地点</strong>
                <span>深圳市 · 来深建设者之家（各街道站点）</span>
              </div>
              <div className="contact-item">
                <strong>💬 在线咨询</strong>
                <span>点击右下角 AI 助手，24 小时在线</span>
              </div>
              <div className="contact-item">
                <strong>🎁 支持方式</strong>
                <span>志愿者报名 / 染材捐赠 / 场地合作</span>
              </div>
              <div className="contact-note">
                想加入讲师培训？在 AI 助手里发送"报名讲师培训"即可进入预约流程。
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">合作伙伴</span>
            <h2>感谢他们让色彩流动起来</h2>
          </div>
          <div className="partners">
            {partners.map((p) => (
              <div key={p} className="partner">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">常见问题</span>
            <h2>你可能想问</h2>
          </div>
          <div className="faqs">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq" open={i === 0}>
                <summary>
                  <span>Q</span>
                  {f.q}
                </summary>
                <div className="faq__body">{f.a}</div>
              </details>
            ))}
          </div>

          <div className="about-tip">
            <strong>🤖 还有其他问题？</strong>
            点击页面右下角的「草木染文化助手」，让 AI 立即为你解答。
          </div>
        </div>
      </section>
    </>
  );
}
