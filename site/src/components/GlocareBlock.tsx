import { Link } from 'react-router-dom';
import { findMetric, projects } from '@data/projects';
import type { Metric } from '@data/projects';
import { glocareBars, glocareScale } from '@data/site';

const num = (v?: string) => Number((v ?? '').replace(/[^0-9.]/g, ''));
const defined = (m: Metric | undefined): m is Metric => m !== undefined;

/** 글로케어: 소개, 운영 중 표시, 줄어든 비율을 앞에 둔 속도 막대, 작업 규모 */
export default function GlocareBlock() {
  const p = projects.find((x) => x.slug === 'glocare');
  const bars = glocareBars
    .map((b) => ({ m: findMetric(b.key), note: b.note }))
    .filter((b): b is { m: Metric; note: string } => defined(b.m));
  const scale = glocareScale.map(findMetric).filter(defined);
  if (!p) return null;
  const live = p.tags.find((t) => t.accent);

  return (
    <div id="glocare" className="glocare">
      <div className="glocare__head">
        <div className="glocare__title">
          <span className="ty-eyebrow">해온 일, {p.period}</span>
          <div className="glocare__h2row">
            <h2 className="glocare__h2">글로케어 — 외국인 요양보호사 교육 회사의 직원용 관리자 화면</h2>
            {live ? <span className="ty-badge glocare__live">{live.label}</span> : null}
          </div>
        </div>
        {p.aiMode ? <span className="ty-badge ty-badge--quiet">{p.aiMode}</span> : null}
      </div>
      <p className="glocare__lead">{p.summary}</p>
      {p.roles ? (
        <ul className="roles" aria-label="글로케어에서 맡은 일">
          {p.roles.map((r) => (
            <li key={r.name} className="role">
              <strong className="role__name">{r.name}</strong>
              <span className="role__line">{r.line}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="glocare__cards">
        <div className="ty-card gcard">
          <span className="gcard__kicker">속도</span>
          <strong className="gcard__title">관리자 웹 로딩 개선, 대시보드를 탭으로 나누고 다시 재서 확인</strong>
          <ul className="bars">
            {bars.map(({ m, note }) => {
              const pct = Math.round((num(m.value) / num(m.from)) * 100);
              const label = m.label.split('.')[0];
              return (
                <li key={m.label} className="bar">
                  <span className="bar__what">
                    <span className="bar__cut">−{100 - pct}%</span>
                    {label}
                  </span>
                  <span className="bar__pair">
                    <span className="bar__tag">전</span>
                    <span className="bar__track">
                      <span className="bar__fill bar__fill--before" style={{ width: '100%' }} />
                    </span>
                    <span className="bar__num bar__num--before">
                      {m.from}
                      {m.unit}
                    </span>
                    <span className="bar__tag">후</span>
                    <span className="bar__track">
                      <span className="bar__fill" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="bar__num">
                      {m.value}
                      {m.unit}
                    </span>
                  </span>
                  <span className="bar__basis">{note}</span>
                </li>
              );
            })}
          </ul>
          <span className="gcard__basis">막대 길이는 걸린 시간(짧을수록 빠름), 측정 조건은 케이스 스터디에 있음</span>
        </div>
      </div>

      <div className="glocare__foot">
        <Link className="glocare__more" to="/work/glocare">
          글로케어에서 정한 것과 틀린 것 →
        </Link>
        <span className="glocare__scale">
          머지된 MR {scale[0]?.value}건, 완료한 작업 티켓 {scale[1]?.value}건, 기준 SSAFY GitLab, Jira, 2026.11.20 조회
        </span>
      </div>
    </div>
  );
}
