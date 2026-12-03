import React, { useState } from 'react';
import type { FlagshipProject, Locale } from '../data/portfolio';

interface Props {
  id: FlagshipProject['id'];
  locale: Locale;
  theme: 'light' | 'dark';
}

export const ProjectSpecimen: React.FC<Props> = ({ id, locale, theme }) => {
  const isZh = locale === 'zh-CN';
  const langKey = isZh ? 'zh' : 'en';

  // Local tab states per specimen
  const [cortexView, setCortexView] = useState<'graph' | 'trace'>('graph');
  const [specLab, setSpecLab] = useState<'userspec' | 'monkeyspec'>('userspec');
  const [gprScreen, setGprScreen] = useState<'home' | 'briefing' | 'evolution'>('home');

  if (id === 'cortexos') {
    return (
      <div className="specimen-frame">
        <div className="specimen-bar">
          <span>apps/desktop · GraphViewport.tsx</span>
          <div className="specimen-tabs" role="tablist">
            <button
              type="button"
              className={`specimen-tab ${cortexView === 'graph' ? 'active' : ''}`}
              onClick={() => setCortexView('graph')}
            >
              {isZh ? '知识关系图' : 'Knowledge Graph'}
            </button>
            <button
              type="button"
              className={`specimen-tab ${cortexView === 'trace' ? 'active' : ''}`}
              onClick={() => setCortexView('trace')}
            >
              {isZh ? '执行轨迹投影' : 'Execution Trace'}
            </button>
          </div>
        </div>
        <div className="specimen-body">
          {cortexView === 'graph' ? (
            <div>
              <svg
                viewBox="0 0 460 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                aria-label="CortexOS Knowledge Graph Lineage"
              >
                {/* Subtle grid lines */}
                <line x1="20" y1="55" x2="440" y2="55" stroke="var(--rule-hairline)" strokeDasharray="3 3" />
                <line x1="20" y1="115" x2="440" y2="115" stroke="var(--rule-hairline)" strokeDasharray="3 3" />
                <line x1="20" y1="175" x2="440" y2="175" stroke="var(--rule-hairline)" strokeDasharray="3 3" />

                {/* Graph edges */}
                <path d="M108 62 C155 62, 165 110, 212 110" stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" />
                <path d="M108 162 C155 162, 165 118, 212 118" stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" />
                <path d="M268 114 L342 74" stroke="var(--accent-cobalt)" strokeWidth="1.4" fill="none" />
                <path d="M268 114 L342 156" stroke="var(--accent-sage)" strokeWidth="1.4" fill="none" />

                {/* Source Node 1 */}
                <rect x="24" y="42" width="84" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--rule-hairline)" />
                <text x="34" y="59" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)">
                  source#v2
                </text>
                <text x="34" y="73" fill="var(--ink-muted)" fontSize="9.5" fontFamily="var(--font-sans)">
                  {isZh ? 'L18–L42 摘录' : 'Lines 18–42'}
                </text>

                {/* Source Node 2 */}
                <rect x="24" y="142" width="84" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--rule-hairline)" />
                <text x="34" y="159" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)">
                  chat#turn9
                </text>
                <text x="34" y="173" fill="var(--ink-muted)" fontSize="9.5" fontFamily="var(--font-sans)">
                  {isZh ? '讨论沉淀草稿' : 'Draft note'}
                </text>

                {/* Center Approved Knowledge */}
                <circle cx="240" cy="114" r="30" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
                <circle cx="240" cy="114" r="5" fill="var(--accent-cobalt)" />
                <text x="240" y="158" textAnchor="middle" fill="var(--ink-primary)" fontSize="11" fontFamily="var(--font-mono)">
                  {isZh ? '已确认知识 · rev.4' : 'Approved · rev.4'}
                </text>

                {/* FTS5 Retrieval */}
                <rect x="342" y="52" width="98" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-cobalt)" />
                <text x="352" y="69" fill="var(--accent-cobalt)" fontSize="10" fontFamily="var(--font-mono)">
                  SQLite FTS5
                </text>
                <text x="352" y="83" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="var(--font-sans)">
                  {isZh ? '词法检索生效池' : 'Active index'}
                </text>

                {/* Citation Binding */}
                <rect x="342" y="136" width="98" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-sage)" />
                <text x="352" y="153" fill="var(--accent-sage)" fontSize="10" fontFamily="var(--font-mono)">
                  [cite #1, #2]
                </text>
                <text x="352" y="167" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="var(--font-sans)">
                  {isZh ? '双向原位回查' : 'Exact jump-back'}
                </text>
              </svg>
              <div
                style={{
                  marginTop: 10,
                  paddingTop: 10,
                  borderTop: '1px solid var(--rule-hairline)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--ink-muted)',
                }}
              >
                <span>{isZh ? 'Tauri IPC 隔离：前端零文件/DB 直连权限' : 'Tauri IPC boundary: zero direct UI FS/DB access'}</span>
                <span>127.0.0.1:11434 · Ollama</span>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                {
                  step: '01 · prepare_tx',
                  meta: 'rusqlite WAL',
                  desc: isZh
                    ? '同一事务写入消息、ExecutionRun、精确上下文快照与引用锚点；准备失败不触发模型请求'
                    : 'Single SQLite transaction commits message, ExecutionRun, exact context snapshot, and citation anchors',
                },
                {
                  step: '02 · run_channel',
                  meta: 'reqwest → Ollama',
                  desc: isZh
                    ? '携带运行标识的流式 Channel 回传增量 Token，按真实时刻记录发送尝试与首包延迟'
                    : 'Run-scoped Tauri Channel streams chunks while logging real wall-clock dispatch and first-byte events',
                },
                {
                  step: '03 · event_projection',
                  meta: 'execution_events',
                  desc: isZh
                    ? '执行视图由追加式事件投影生成；取消、超时或重启均如实保留已收内容，绝不补造历史快照'
                    : 'Trace view projects strictly from append-only events; cancellations and restarts preserve partial truth',
                },
              ].map((row) => (
                <div
                  key={row.step}
                  style={{
                    padding: '10px 12px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--rule-hairline)',
                    borderRadius: 6,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ color: 'var(--accent-cobalt)', fontWeight: 500 }}>{row.step}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{row.meta}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>{row.desc}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (id === 'specs') {
    const isUser = specLab === 'userspec';
    const mascotSrc = isUser
      ? './projects/userspec/mascot.png'
      : './projects/monkeyspec/mascot.png';
    const modesSrc = isUser
      ? `./projects/userspec/modes-${langKey}-${theme}.svg`
      : `./projects/monkeyspec/modes-${langKey}-${theme}.svg`;

    return (
      <div className="specimen-frame">
        <div className="specimen-bar">
          <span>{isUser ? 'Subject #01 · Blind Usability' : 'Subject #02 · Blind Saboteur'}</span>
          <div className="specimen-tabs" role="tablist">
            <button
              type="button"
              className={`specimen-tab ${isUser ? 'active' : ''}`}
              onClick={() => setSpecLab('userspec')}
            >
              UserSpec
            </button>
            <button
              type="button"
              className={`specimen-tab ${!isUser ? 'active' : ''}`}
              onClick={() => setSpecLab('monkeyspec')}
            >
              MonkeySpec
            </button>
          </div>
        </div>
        <div className="specimen-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '92px 1fr',
              gap: 16,
              alignItems: 'center',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--rule-hairline)',
              borderRadius: 8,
              padding: 12,
            }}
          >
            <img
              src={mascotSrc}
              alt={isUser ? 'UserSpec Test Subject #01' : 'MonkeySpec Test Subject #02'}
              style={{
                width: 88,
                height: 88,
                objectFit: 'contain',
                borderRadius: 6,
                background: 'var(--bg-subtle)',
              }}
              loading="lazy"
            />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  color: isUser ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
                  marginBottom: 4,
                }}
              >
                {isUser
                  ? isZh
                    ? '0 源码读取 · 仅接收裸 URL / 窗口 PID'
                    : '0 Repo Files Read · Bare URL / Window PID Only'
                  : isZh
                    ? '先快照本地库 · 黑盒破坏 · 无污染回滚'
                    : 'Snapshot First · Blind Chaos · Clean Restore'}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                {isUser
                  ? isZh
                    ? '模拟手持冰奶茶、毫无耐心的真实首访用户：5 秒首屏四问门禁 → 无引导全流程发现 → 禁按 F5 的跨页联动校验。'
                    : 'Simulates an uninvested first-time visitor: 5s comprehension gate → unguided workflow walkthrough → F5-free live state sync.'
                  : isZh
                    ? '模拟零耐心的破坏型用户：200ms 内连击 5 次提交、塞入 220 字符无空格串与伪造 PNG，联动 UI / 5xx / 数据库脏行三路取证。'
                    : 'Mashes CTAs 5× in 200ms, feeds 220-char unbroken strings & fake PNGs, catching bugs across UI, HTTP 5xx, and dirty DB rows.'}
              </div>
            </div>
          </div>

          <img
            src={modesSrc}
            alt={isUser ? 'UserSpec Depth Modes' : 'MonkeySpec Intensity Modes'}
            style={{
              width: '100%',
              borderRadius: 6,
              border: '1px solid var(--rule-hairline)',
            }}
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  if (id === 'gpr') {
    const imgSrc = `./projects/gpr/${gprScreen}-${langKey}.png`;
    return (
      <div className="specimen-frame">
        <div className="specimen-bar">
          <span>Flutter v1.1 · {isZh ? '双语实机回归截图' : 'Bilingual Captures'}</span>
          <div className="specimen-tabs" role="tablist">
            <button
              type="button"
              className={`specimen-tab ${gprScreen === 'home' ? 'active' : ''}`}
              onClick={() => setGprScreen('home')}
            >
              {isZh ? '周末主页' : 'Home'}
            </button>
            <button
              type="button"
              className={`specimen-tab ${gprScreen === 'briefing' ? 'active' : ''}`}
              onClick={() => setGprScreen('briefing')}
            >
              {isZh ? '信源简报' : 'Briefing'}
            </button>
            <button
              type="button"
              className={`specimen-tab ${gprScreen === 'evolution' ? 'active' : ''}`}
              onClick={() => setGprScreen('evolution')}
            >
              {isZh ? '3D 演进' : 'Evolution'}
            </button>
          </div>
        </div>
        <div
          className="specimen-body"
          style={{
            display: 'grid',
            gridTemplateColumns: '176px 1fr',
            gap: 18,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              borderRadius: 12,
              overflow: 'hidden',
              border: '1px solid var(--rule-hairline)',
              background: 'var(--bg-elevated)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            }}
          >
            <img
              src={imgSrc}
              alt={`GrandPrixReminder ${gprScreen} (${locale})`}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              loading="lazy"
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-sage)' }}>
              {gprScreen === 'home' && (isZh ? 'VIEW 01 · 赛程与提醒状态' : 'VIEW 01 · Weekend & Reminders')}
              {gprScreen === 'briefing' && (isZh ? 'VIEW 02 · 可溯源赛后简报' : 'VIEW 02 · Source-Linked Briefing')}
              {gprScreen === 'evolution' && (isZh ? 'VIEW 03 · 套件升级生命周期' : 'VIEW 03 · Technical Evolution')}
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
              {gprScreen === 'home' &&
                (isZh
                  ? '以分割线与字号层级组织信息密度：直观展示下一场正赛倒计时、本地时区练习赛/排位赛时间表，以及系统通知权限真实就绪状态。'
                  : 'Typography and hairline dividers organize session times, countdowns, spoiler-free toggles, and actual OS notification permission status.')}
              {gprScreen === 'briefing' &&
                (isZh
                  ? '每条赛后结论、车手引语均绑定原始官方信源并共享跨语言证据 ID；无可靠证据支撑的字段直接留空，防止模型自由发挥。'
                  : 'Every story, result, and driver quote links back to verified official sources; unsupported claims stay hidden across both EN and ZH.')}
              {gprScreen === 'evolution' &&
                (isZh
                  ? '围绕前翼、底板、侧箱等气动升级节点提供时间轴、五向视角、爆炸拆解与幽灵对比，清晰区分已验证事实与图解示意。'
                  : 'Tracks aero and floor upgrades across the season with 5 camera angles, Exploded view, Ghost Compare, and explicit component source citations.')}
            </p>
            <div
              style={{
                paddingTop: 8,
                borderTop: '1px solid var(--rule-hairline)',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--ink-muted)',
              }}
            >
              {isZh ? '提示：切换右上角中/英语言可同步查看对应语种界面' : 'Tip: Toggle ZH/EN in header to inspect localized captures'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'quantnova') {
    return (
      <div className="specimen-frame">
        <div className="specimen-bar">
          <span>cpp_client (Qt 6.8) ↔ api (FastAPI) ↔ python_engine</span>
          <span>SQLite</span>
        </div>
        <div className="specimen-body">
          <svg
            viewBox="0 0 460 190"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            aria-label="QuantNova Efficient Frontier and Monte Carlo Band"
          >
            {/* Axes */}
            <line x1="44" y1="20" x2="44" y2="156" stroke="var(--rule-hairline)" />
            <line x1="44" y1="156" x2="436" y2="156" stroke="var(--rule-hairline)" />
            <line x1="44" y1="65" x2="436" y2="65" stroke="var(--rule-hairline)" strokeDasharray="3 3" />
            <line x1="44" y1="110" x2="436" y2="110" stroke="var(--rule-hairline)" strokeDasharray="3 3" />

            {/* Confidence fan */}
            <path
              d="M64 136 Q 170 52, 416 28 L 416 92 Q 185 96, 64 136 Z"
              fill="var(--accent-amber-soft)"
            />

            {/* Efficient Frontier curve */}
            <path
              d="M92 144 C 110 92, 195 48, 412 36"
              fill="none"
              stroke="var(--accent-amber)"
              strokeWidth="2"
            />

            {/* Min Variance point */}
            <circle cx="106" cy="118" r="4.5" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.6" />
            <text x="116" y="122" fill="var(--ink-secondary)" fontSize="10" fontFamily="var(--font-mono)">
              Min Var
            </text>

            {/* Max Sharpe Tangency point */}
            <circle cx="218" cy="64" r="5.5" fill="var(--accent-terracotta)" />
            <text x="228" y="60" fill="var(--ink-primary)" fontSize="10.5" fontFamily="var(--font-mono)">
              {isZh ? '最大夏普组合 (Sharpe 1.84)' : 'Max Sharpe (1.84)'}
            </text>

            {/* Axis Labels */}
            <text x="48" y="32" fill="var(--ink-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
              {isZh ? '期望收益 E(R)' : 'Expected Return E(R)'}
            </text>
            <text x="330" y="174" fill="var(--ink-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
              {isZh ? '波动率 σ / VaR(95%)' : 'Volatility σ / VaR(95%)'}
            </text>
          </svg>

          <div
            style={{
              marginTop: 10,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
            }}
          >
            {[
              { k: 'VaR / CVaR (95%)', v: '-2.14% / -3.08%' },
              { k: isZh ? '真实持仓导入' : 'Broker CSV', v: isZh ? 'GBK 列名自适应' : 'Auto GBK Schema' },
              { k: isZh ? '单测保障' : 'Test Suites', v: 'GTest + pytest' },
            ].map((cell) => (
              <div
                key={cell.k}
                style={{
                  padding: '8px 10px',
                  borderRadius: 6,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--rule-hairline)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-muted)' }}>
                  {cell.k}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-primary)', marginTop: 2 }}>
                  {cell.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Cognitive Arena
  return (
    <div className="specimen-frame">
      <div className="specimen-bar">
        <span>Cognitive Arena · Web + Spring Boot + SwiftUI</span>
        <span>HackaStone 2026</span>
      </div>
      <div className="specimen-body">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8,
            marginBottom: 12,
          }}
        >
          {[
            { name: 'Atlas', role: isZh ? '命题立论' : 'Thesis Framing' },
            { name: 'Nova', role: isZh ? '反例质询' : 'Counter-Example' },
            { name: 'Forge', role: isZh ? '跨学科综合' : 'Synthesis' },
            { name: 'Ledger', role: isZh ? '论据核查' : 'Logic Audit' },
            { name: 'Echo', role: isZh ? '苏格拉底追问' : 'Socratic Probe' },
            { name: 'Sentinel', role: isZh ? '思维画像评估' : 'Portrait Eval' },
          ].map((ag) => (
            <div
              key={ag.name}
              style={{
                padding: '9px 10px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--rule-hairline)',
                borderRadius: 6,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-cobalt)', fontWeight: 500 }}>
                {ag.name}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-secondary)', marginTop: 2 }}>{ag.role}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 6,
            background: 'var(--bg-elevated)',
            border: '1px solid var(--rule-hairline)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
            fontSize: 12.5,
            color: 'var(--ink-secondary)',
          }}
        >
          <span>
            {isZh
              ? '思想家地图 · 双人辩论 · 多思想家圆桌 · 认知画像'
              : 'Thinker Map · 1v1 Debate · Roundtable · Cognitive Portrait'}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-primary)' }}>
            Singapore → Amsterdam Finals
          </span>
        </div>
      </div>
    </div>
  );
};
