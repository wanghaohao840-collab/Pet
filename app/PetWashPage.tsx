'use client';

import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

type TextPair = [string, string];
type TextTriple = [string, string, string];

const navItems: TextPair[] = [
  ['environment', '环境'],
  ['services', '洗护项目'],
  ['flow', '流程'],
  ['packages', '套餐'],
  ['location', '门店位置'],
];

const stats: TextPair[] = [
  ['45min', '小型宠基础洗护'],
  ['1v1', '安抚式护理'],
  ['24h', '预约状态回传'],
];

const tickerItems: string[] = ['零号泡泡舱在线', '犬猫分区洗护', '邦布外壳清洁', '爪垫护理补给', '预约后发送护理记录'];

const environments: TextTriple[] = [
  ['/assets/interior-reception.png', '接待候客区', '前台、候客沙发和护理用品陈列集中在入口，宠物到店后可以先完成登记与情绪安抚。'],
  ['/assets/interior-bathing.png', '专业洗澡区', '不锈钢浴缸、玻璃隔断和防滑地面构成干净明亮的洗澡空间，适合犬猫分区操作。'],
  ['/assets/interior-grooming.png', '吹护造型区', '升降美容台、低噪吹风设备与工具抽屉围绕护理台布置，旁侧设有休息舱减少等待压力。'],
];

const services: TextTriple[] = [
  ['基础泡泡洗', '清洁毛发、吹干梳理、耳眼基础清洁，适合日常巡街后的快速恢复。', '￥79'],
  ['深层毛发整备', '去浮毛、开结、营养护理和蓬松定型，长毛宠与换毛季优先推荐。', '￥139'],
  ['爪垫与细节护理', '修爪、脚底毛清理、爪垫滋润、肛门腺护理，细节补给一站完成。', '￥49'],
  ['邦布外壳清洁', '外壳除尘、缝隙清洁、屏幕擦拭和可动结构检查，恢复高亮待机状态。', '￥66'],
];

const steps: TextPair[] = [
  ['登记档案', '记录体型、年龄、过敏史、攻击性与常用护理习惯。'],
  ['状态扫描', '检查皮肤、毛结、耳眼和爪垫，现场确认护理方案。'],
  ['分区洗护', '犬猫分区，敏感宠低噪吹干，减少等待与交叉压力。'],
  ['回传报告', '发送护理照片、消费明细和下次洗护建议。'],
];

const packageColumns: TextTriple[][] = [
  [
    ['街区巡逻小队', '小型犬猫基础洗护、耳眼清洁、吹干梳顺。', '￥99'],
    ['空洞归来修复', '深层清洁、去浮毛、护毛素、爪垫护理。', '￥169'],
    ['邦布亮面维护', '机体外壳清洁、关节缝隙除尘、屏幕养护。', '￥88'],
  ],
  [
    ['月卡补给', '4 次基础洗护，赠 1 次爪垫护理，适合活跃宠。', '￥329'],
    ['换毛季特训', '去浮毛、开结、营养护理、家庭梳毛建议。', '￥219'],
    ['紧急整备', '雨天泥点、异味、局部污染快速处理。', '￥59+'],
  ],
];

function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="新艾利都宠物洗护站">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 48 48" role="img">
            <path fill="none" stroke="#151616" strokeWidth="5" strokeLinecap="square" d="M13 29c0-8 5-14 11-14s11 6 11 14" />
            <path fill="#151616" d="M13 29h22v8H13zM9 18h8v8H9zM31 18h8v8h-8z" />
          </svg>
        </span>
        <span>新艾利都宠物洗护站</span>
      </a>
      <nav className="nav" aria-label="主导航">
        {navItems.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        <a className="nav-cta" href="#appointment">预约</a>
      </nav>
    </header>
  );
}

type SectionHeadProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function SectionHead({ id, title, children }: SectionHeadProps) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <div className="kicker"><span className="pulse" aria-hidden="true" /> HIA 认证友好门店 · 非官方同人主题</div>
        <h1 id="hero-title">绳匠下线，毛孩子上线。</h1>
        <p className="hero-copy">给新艾利都的猫、犬、邦布同伴做一次清爽整备：低刺激沐浴、毛发护理、爪垫清洁和情绪安抚，从街区巡逻到沙发待机都干净利落。</p>
        <div className="hero-actions">
          <a className="btn" href="#appointment">立即预约</a>
          <a className="btn dark" href="#services">查看项目</a>
        </div>
        <div className="hero-note" aria-label="门店亮点">
          {stats.map(([value, label]) => (
            <div className="stat" key={value}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </div>
      <figure className="poster" aria-label="宠物洗护店环境图">
        <span className="poster-tag">OPEN</span>
        <img src="/assets/interior-reception.png" alt="高端宠物洗护店接待区" />
      </figure>
    </section>
  );
}

function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[...tickerItems, ...tickerItems].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}
      </div>
    </div>
  );
}

function EnvironmentSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % environments.length);
    }, 5200);

    return () => window.clearInterval(timerId);
  }, []);

  const showSlide = (index: number) => setActiveIndex((index + environments.length) % environments.length);

  return (
    <section className="environment" id="environment" aria-labelledby="environment-title">
      <SectionHead id="environment-title" title="店内环境">三处核心区域以真实高端洗护店空间呈现：接待候客、专业洗澡、吹护造型，各区动线清晰，适合犬猫分区护理。</SectionHead>
      <div className="environment-shell" aria-roledescription="carousel">
        <div className="environment-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {environments.map(([image, title, text]) => (
            <figure className="environment-slide" key={title}>
              <img src={image} alt={`高端宠物洗护店${title}`} />
              <figcaption><h3>{title}</h3><p>{text}</p></figcaption>
            </figure>
          ))}
        </div>
        <div className="environment-controls">
          <button className="environment-btn" type="button" onClick={() => showSlide(activeIndex - 1)} aria-label="上一张">&lsaquo;</button>
          <button className="environment-btn" type="button" onClick={() => showSlide(activeIndex + 1)} aria-label="下一张">&rsaquo;</button>
        </div>
      </div>
      <div className="environment-dots" aria-label="店内环境轮播分页">
        {environments.map(([, title], index) => (
          <button className={`environment-dot${index === activeIndex ? ' is-active' : ''}`} type="button" key={title} onClick={() => showSlide(index)} aria-label={`查看${title}`} />
        ))}
      </div>
    </section>
  );
}

function ServiceIcon() {
  return (
    <svg viewBox="0 0 48 48">
      <path fill="none" stroke="#151616" strokeWidth="5" d="M15 19c0-5 4-9 9-9s9 4 9 9v4c0 5-4 9-9 9s-9-4-9-9z" />
      <path fill="none" stroke="#151616" strokeWidth="5" d="M12 36h24" />
    </svg>
  );
}

function ServicesSection() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <SectionHead id="services-title" title="洗护项目">按体型、毛量和情绪状态分配护理时长。所有用品均为低刺激配方，敏感宠会先做皮肤与毛发检查。</SectionHead>
      <div className="service-grid">
        {services.map(([title, text, price]) => (
          <article className="card" key={title}>
            <div><span className="icon-box" aria-hidden="true"><ServiceIcon /></span><h3>{title}</h3><p>{text}</p></div>
            <div className="price"><span>起</span><strong>{price}</strong></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WorkflowSection() {
  return (
    <section className="workflow" id="flow" aria-labelledby="flow-title">
      <SectionHead id="flow-title" title="门店流程">像接委托一样透明，每一步都能确认状态。护理结束后会发送照片与注意事项。</SectionHead>
      <div className="steps">
        {steps.map(([title, text]) => <article className="step" key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
  );
}

function PackagesSection() {
  return (
    <section className="packages" id="packages" aria-labelledby="packages-title">
      <SectionHead id="packages-title" title="推荐套餐">根据日常活动强度选择。第一次到店建议先选标准档，护理师会按实际情况调整。</SectionHead>
      <div className="package-layout">
        {packageColumns.map((column, index) => (
          <div className="menu" key={index}>
            {column.map(([title, text, price]) => (
              <div className="menu-row" key={title}><div><h3>{title}</h3><p>{text}</p></div><strong className="badge">{price}</strong></div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section className="location" id="location" aria-labelledby="location-title">
      <SectionHead id="location-title" title="门店位置">按照你提供的地址标记：上海市宜川路街道陕西北路 1620 号。版式采用高德地图式的位置页呈现，方便访客查看地址并打开导航。</SectionHead>
      <div className="location-grid">
        <figure className="map-card" aria-label="上海市宜川路街道陕西北路1620号门店地图标记">
          <img src="/assets/amap-pet-store-location.png" alt="高德地图风格位置图，蓝色定位点标记宠物洗护站" />
        </figure>
        <aside className="location-panel" aria-label="门店位置信息">
          <div>
            <h3>门店详情</h3>
            <p>门店位置已按高德地图瓦片形式展示，蓝色定位点对应陕西北路 1620 号，可直接打开高德地图继续导航。</p>
            <div className="address-list">
              <span><b>门店地址</b><em>上海市宜川路街道陕西北路 1620 号</em></span>
              <span><b>营业时间</b><em>10:00-22:00</em></span>
              <span><b>适合到店</b><em>犬猫洗护、爪垫护理、日常清洁</em></span>
            </div>
          </div>
          <div className="location-actions">
            <a className="btn" href="https://uri.amap.com/search?keyword=%E4%B8%8A%E6%B5%B7%E5%B8%82%E5%AE%9C%E5%B7%9D%E8%B7%AF%E8%A1%97%E9%81%93%E9%99%95%E8%A5%BF%E5%8C%97%E8%B7%AF1620%E5%8F%B7" target="_blank" rel="noreferrer">高德地图导航</a>
            <a className="btn dark" href="#appointment">预约到店</a>
          </div>
        </aside>
      </div>
    </section>
  );
}

function AppointmentSection() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus(`${data.get('owner') || '代理人'}，${data.get('pet') || '同伴'}的洗护预约信号已记录。护理师会在 10 分钟内确认档期。`);
    form.reset();
  };

  return (
    <section className="appointment" id="appointment" aria-labelledby="appointment-title">
      <aside className="terminal">
        <div className="terminal-head" aria-hidden="true"><span className="dot" /><span className="dot" /><span className="dot" /></div>
        <h2 id="appointment-title">预约终端</h2>
        <p>提交后页面会生成预约提示。实际门店可把这里接入客服微信、表单接口或小程序预约。</p>
        <div className="signal-list" aria-label="营业信息">
          <span><b>营业时间</b><em>10:00-22:00</em></span>
          <span><b>位置</b><em>陕西北路 1620 号</em></span>
          <span><b>接待对象</b><em>猫 / 犬 / 邦布</em></span>
        </div>
      </aside>
      <form id="bookingForm" onSubmit={handleSubmit}>
        <div className="field-grid">
          <label>你的称呼<input name="owner" type="text" placeholder="例如：铃" required /></label>
          <label>联系方式<input name="contact" type="tel" placeholder="手机号或社交账号" required /></label>
        </div>
        <div className="field-grid">
          <label>同伴类型<select name="pet" required defaultValue=""><option value="">请选择</option><option>猫咪</option><option>狗狗</option><option>邦布</option><option>其他小型宠</option></select></label>
          <label>希望时间<input name="time" type="datetime-local" required /></label>
        </div>
        <label>护理需求<textarea name="note" placeholder="体型、毛量、是否怕水、是否需要修爪等" /></label>
        <button className="btn" type="submit">发送预约信号</button>
        <p className="form-status" id="formStatus" aria-live="polite">{status}</p>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <span>NEO ERIDU PET WASH · FAN THEME PAGE</span>
      <span>本页面为同人风格单页示例，与官方无关联。</span>
    </footer>
  );
}

export default function PetWashPage() {
  return (
    <>
      <Header />
      <main id="top">
        <HeroSection />
        <Ticker />
        <EnvironmentSection />
        <ServicesSection />
        <WorkflowSection />
        <PackagesSection />
        <LocationSection />
        <AppointmentSection />
      </main>
      <Footer />
    </>
  );
}
