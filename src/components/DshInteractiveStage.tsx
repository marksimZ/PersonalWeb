import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DSH_PLUGINS, type DshPluginItem, type Locale } from '../data/portfolio';

interface Props {
  locale: Locale;
}

export const DshInteractiveStage: React.FC<Props> = ({ locale }) => {
  const isZh = locale === 'zh-CN';
  const [activeId, setActiveId] = useState<DshPluginItem['id']>('radar');
  const [receiptExpanded, setReceiptExpanded] = useState(true);

  const activePlugin = DSH_PLUGINS.find((p) => p.id === activeId) ?? DSH_PLUGINS[0];

  return (
    <div className="ecosystem-split">
      {/* Left Column: Plugin Selector List */}
      <div>
        <div className="plugin-selector-list" role="tablist" aria-label="DeepSeek Harness Plugins">
          {DSH_PLUGINS.map((plugin) => {
            const isSelected = plugin.id === activeId;
            return (
              <button
                key={plugin.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`plugin-row-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setActiveId(plugin.id)}
              >
                <div className="plugin-row-head">
                  <span className="plugin-row-name">{plugin.name}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {plugin.slot}
                  </span>
                </div>
                <p className="plugin-row-desc">{plugin.tagline[locale]}</p>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 18, paddingLeft: 2 }}>
          <p style={{ margin: '0 0 12px', fontSize: 13.8, color: 'var(--ink-secondary)' }}>
            {activePlugin.detail[locale]}
          </p>
          <a
            href={activePlugin.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link"
          >
            <span>
              {isZh ? `查看 ${activePlugin.name} 源码` : `Inspect ${activePlugin.name} on GitHub`}
            </span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {/* Right Column: Faithful DeepSeek Harness Host UI Simulation */}
      <div className="specimen-frame">
        <div className="specimen-bar">
          <span>DeepSeek Harness · Cordis Web UI Host</span>
          <span>Zero-Build Plugin Seat</span>
        </div>

        <div
          className="specimen-body"
          style={{
            position: 'relative',
            minHeight: 296,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            paddingRight: activeId === 'balance' ? 26 : 18,
          }}
        >
          {/* Top bar with Session Radar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 12,
              marginBottom: 14,
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)' }}>
              session / refactor-auth
            </span>

            <div
              style={{
                padding: '4px 10px',
                borderRadius: 999,
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                border:
                  activeId === 'radar'
                    ? '1px solid var(--accent-terracotta)'
                    : '1px solid var(--rule-hairline)',
                background:
                  activeId === 'radar' ? 'var(--accent-terracotta-soft)' : 'var(--bg-elevated)',
                color: 'var(--ink-primary)',
              }}
            >
              ● {isZh ? '1 等审批 · 1 运行中 · +1 子代理' : '1 Approval · 1 Running · +1 Sub'}
            </div>
          </div>

          {/* Dynamic Center Stage per selected plugin */}
          {activeId === 'radar' && (
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--rule-hairline)',
                borderRadius: 8,
                padding: 12,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--ink-muted)',
                  marginBottom: 8,
                }}
              >
                <span>{isZh ? '会话雷达（点击即切换）' : 'Session Radar (1-click switch)'}</span>
                <span>{isZh ? '4 个活动' : '4 active'}</span>
              </div>
              {[
                {
                  dot: 'var(--accent-amber)',
                  title: isZh ? '修复登录鉴权' : 'fix-login-guard',
                  state: isZh ? '等审批 · bash' : 'Approval · bash',
                },
                {
                  dot: 'var(--accent-cobalt)',
                  title: isZh ? '重构余额插件' : 'refactor-balance',
                  state: isZh ? '运行中 · 12m (+1 子代理)' : 'Running · 12m (+1 child)',
                },
                {
                  dot: 'var(--accent-terracotta)',
                  title: isZh ? '迁移脚本校验' : 'verify-migration',
                  state: isZh ? '失败 · 1m' : 'Failed · 1m',
                },
                {
                  dot: 'var(--accent-sage)',
                  title: isZh ? '上下文压缩调研' : 'compact-audit',
                  state: isZh ? '完成 · 2m' : 'Done · 2m',
                },
              ].map((s) => (
                <div
                  key={s.title}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '6px 0',
                    borderTop: '1px solid var(--rule-subtle)',
                    fontSize: 12.5,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 99,
                        background: s.dot,
                        display: 'inline-block',
                      }}
                    />
                    <span>{s.title}</span>
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)' }}>
                    {s.state}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeId === 'usage' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
              {/* Completed Turn Receipt */}
              <div
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--rule-hairline)',
                  borderRadius: 8,
                  padding: '10px 12px',
                }}
              >
                <div style={{ fontSize: 12, color: 'var(--accent-sage)', marginBottom: 4 }}>
                  ✓ 3 files changed · 2 commands
                </div>
                <button
                  type="button"
                  onClick={() => setReceiptExpanded((v) => !v)}
                  style={{
                    padding: 0,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11.5,
                    color: 'var(--ink-primary)',
                    textAlign: 'left',
                  }}
                >
                  8 {isZh ? '步' : 'steps'} · 955.0k tok · {isZh ? '缓存' : 'cache'} 97% · ¥0.32 · 2m14s{' '}
                  {receiptExpanded ? '▴' : '▾'}
                </button>
                {receiptExpanded && (
                  <div
                    style={{
                      marginTop: 8,
                      paddingTop: 8,
                      borderTop: '1px solid var(--rule-subtle)',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 4,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: 'var(--ink-muted)',
                    }}
                  >
                    <span>{isZh ? '未缓存输入 30.0k' : 'Uncached in: 30.0k'}</span>
                    <span>{isZh ? '缓存命中 900.0k' : 'Cache hit: 900.0k'}</span>
                    <span>{isZh ? '输出 25.0k' : 'Output: 25.0k'}</span>
                    <span>{isZh ? '计价：官方峰时目录' : 'Rate: Peak catalog'}</span>
                  </div>
                )}
              </div>

              {/* Actionable Context Coach */}
              <div
                style={{
                  padding: '8px 12px',
                  borderRadius: 6,
                  background: 'var(--accent-amber-soft)',
                  border: '1px solid var(--accent-amber)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 12,
                }}
              >
                <span>
                  {isZh
                    ? '上下文已用 83% · 历史约 42.0k 可压缩'
                    : 'Context at 83% · ~42.0k history compactable'}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    padding: '2px 7px',
                    borderRadius: 4,
                    background: 'var(--bg-elevated)',
                  }}
                >
                  /compact
                </span>
              </div>
            </div>
          )}

          {activeId === 'approval' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {/* Non-invasive Explainer Banner */}
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: 'var(--accent-terracotta-soft)',
                  border: '1px solid var(--accent-terracotta)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: 'var(--accent-terracotta)',
                    marginBottom: 6,
                  }}
                >
                  <span>
                    {isZh
                      ? '⚠ 高风险 · 递归或强制删除文件（工作区外越界）'
                      : '⚠ High Risk · Recursive force-delete (Outside workspace)'}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>input.dock</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                  {isZh
                    ? '判定依据：检测到 rm -rf 且目标路径位于当前工作区之外；原审批卡片保持只读未篡改。'
                    : 'Basis: Matched lexical rule `rm -rf` targeting an outside-workspace path. Native card below stays untouched.'}
                </div>
              </div>

              {/* Untouched Native Card */}
              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: 8,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--rule-hairline)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  color: 'var(--ink-muted)',
                }}
              >
                <span>$ rm -rf /tmp/build-cache</span>
                <span>[Allow] [Deny]</span>
              </div>
            </div>
          )}

          {activeId === 'balance' && (
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--rule-hairline)',
                borderRadius: 8,
                padding: 14,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  {isZh ? 'DSH 账户余额（免读 API Key）' : 'Signed-in DSH Balance (Zero API Key read)'}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-cobalt)' }}>
                  ● {isZh ? '余额充足' : 'Healthy (> ¥50)'}
                </span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 22,
                  fontWeight: 500,
                  marginBottom: 8,
                }}
              >
                ¥128.40
              </div>
              <div
                style={{
                  height: 5,
                  borderRadius: 99,
                  background: 'var(--bg-subtle)',
                  overflow: 'hidden',
                  marginBottom: 10,
                }}
              >
                <div style={{ width: '82%', height: '100%', background: 'var(--accent-cobalt)' }} />
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  color: 'var(--ink-secondary)',
                }}
              >
                <span>{isZh ? '本轮已花 ¥0.42' : 'Spent this turn: ¥0.42'}</span>
                <span>{isZh ? '预计还需 ¥0.90 – 2.30' : 'Est. remaining: ¥0.90 – 2.30'}</span>
              </div>
            </div>
          )}

          {/* Composer Stub */}
          <div
            style={{
              padding: '9px 12px',
              borderRadius: 6,
              border: '1px solid var(--rule-hairline)',
              background: 'var(--bg-page)',
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              color: 'var(--ink-muted)',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>{isZh ? '输入指令或 @ 引用文件…' : 'Message DeepSeek Harness…'}</span>
            <span>⏎</span>
          </div>

          {/* Right-edge 4px semantic balance rail */}
          <div
            title="dsh-balance-guard 4px rail"
            style={{
              position: 'absolute',
              top: 12,
              bottom: 12,
              right: 6,
              width: 4,
              borderRadius: 99,
              background: 'var(--rule-hairline)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              overflow: 'hidden',
              outline: activeId === 'balance' ? '2px solid var(--accent-cobalt-soft)' : 'none',
            }}
          >
            <div style={{ height: '78%', width: '100%', background: 'var(--accent-cobalt)' }} />
          </div>
        </div>
      </div>
    </div>
  );
};
