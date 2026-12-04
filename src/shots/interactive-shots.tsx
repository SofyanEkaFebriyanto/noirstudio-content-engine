/**
 * Interactive & keynote-grade motion shots adapted from library/shotcraft/ recipes:
 *   - spotlight-card    (opening/spotlight-hero-card)
 *   - interactive-spec  (interaction/type-and-filter + live UI preview)
 *   - scrub-compare     (data/before-after-slider-scrub, 5:1 speed contrast)
 *   - pipeline-converge (ui-entrance/bezier-source-converge-merge + voice-waveform-live)
 *   - theme-sweep       (interaction/theme-switch-moves, 15-deg diagonal sweep)
 *   - launch-finale     (outro/outro-group-photo-launch, crane + group photo + stage)
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { z } from 'zod';
import { Frame } from '../components/Frame';
import { SceneBody } from '../components/Layout';
import { Mark, Wordmark } from '../components/Logo';
import { Mascot } from '../components/Mascot';
import { Text } from '../components/Text';
import { EASE } from '../engine/ease';
import { clamp, hash01, noise1D, progress } from '../engine/math';
import { THEMES, safeArea, type ShotContext, typeScaleFor } from '../engine/theme';
import type {
  interactiveSpecSchema,
  launchFinaleSchema,
  pipelineConvergeSchema,
  scrubCompareSchema,
  spotlightCardSchema,
  themeSweepSchema,
} from './schemas';

const CursorPointer: React.FC<{
  x: number;
  y: number;
  pressed?: boolean;
  opacity?: number;
  fill?: string;
  stroke?: string;
}> = ({ x, y, pressed = false, opacity = 1, fill = '#f4f1ea', stroke = '#141414' }) => {
  if (opacity <= 0.01) return null;
  const s = pressed ? 0.84 : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-4px, -4px) scale(${s})`,
        transformOrigin: '4px 4px',
        opacity,
        pointerEvents: 'none',
        zIndex: 40,
        filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.45))',
      }}
    >
      <svg width="34" height="38" viewBox="0 0 28 32" fill="none">
        <path
          d="M3 2L24 16.5L14.5 18.2L19.5 28L15.5 30L10.5 20L3 25.5V2Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

function cubicBezierPoint(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number,
): [number, number] {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
  ];
}

// ── 1. Spotlight Card ────────────────────────────────────────────────────
type SpotlightCardProps = z.infer<typeof spotlightCardSchema>;

export const SpotlightCard: React.FC<{ props: SpotlightCardProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const vertical = ctx.height > ctx.width;

  const beamIn = EASE.out(progress(frame, 0, 22));
  const cardIn = EASE.out(progress(frame, 4, 24));
  const scanP = EASE.inOut(progress(frame, 18, 30));
  const mascotIn = EASE.backOut(progress(frame, 10, 22));
  const bob = Math.sin(frame * 0.08) * 4 * cardIn;

  const rotY = (1 - cardIn) * -10;
  const rotX = (1 - cardIn) * 6;
  const cardScale = 0.92 + 0.08 * cardIn;

  const perimeter = 2200;
  const dashOffset = perimeter * (1 - scanP);
  const strokeOpacity = scanP > 0 && scanP < 0.98 ? 0.95 : scanP >= 0.98 ? 0.35 : 0;

  return (
    <Frame ctx={ctx}>
      {/* Volumetric tungsten beam from upper-right */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: beamIn * 0.7,
          background:
            'radial-gradient(ellipse 68% 48% at 54% 46%, rgba(242,164,31,0.16) 0%, rgba(242,164,31,0.04) 48%, rgba(0,0,0,0) 78%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -ctx.height * 0.15,
          right: -ctx.width * 0.12,
          width: ctx.width * 0.72,
          height: ctx.height * 0.85,
          transform: 'rotate(24deg)',
          background:
            'linear-gradient(180deg, rgba(242,164,31,0.18) 0%, rgba(242,164,31,0.05) 55%, rgba(242,164,31,0) 100%)',
          filter: 'blur(28px)',
          opacity: beamIn * 0.85,
          pointerEvents: 'none',
        }}
      />

      <SceneBody ctx={ctx} align="center" gap={scale.body * 0.85}>
        {props.mascotPose ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              opacity: mascotIn,
              transform: `translateY(${(1 - mascotIn) * 18}px) scale(${0.92 + 0.08 * mascotIn})`,
            }}
          >
            <Mascot ctx={ctx} pose={props.mascotPose} size={vertical ? 260 : 210} />
          </div>
        ) : null}

        <div
          style={{
            position: 'relative',
            borderRadius: 20,
            background: theme.colors.surface,
            border: `1px solid ${theme.colors.line}`,
            padding: `${scale.body * 1.15}px ${scale.body * 1.05}px`,
            opacity: cardIn,
            transform: `perspective(1200px) rotateY(${rotY}deg) rotateX(${rotX}deg) translateY(${(1 - cardIn) * 26 + bob}px) scale(${cardScale})`,
            boxShadow: `0 28px 64px rgba(0,0,0,0.65), 0 0 0 1px rgba(242,164,31,0.08)`,
            overflow: 'hidden',
          }}
        >
          {/* Single perimeter scan beam */}
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
            viewBox="0 0 800 420"
            preserveAspectRatio="none"
          >
            <rect
              x="2"
              y="2"
              width="796"
              height="416"
              rx="18"
              ry="18"
              fill="none"
              stroke={theme.colors.accent}
              strokeWidth="3"
              strokeDasharray={`${perimeter * 0.28} ${perimeter}`}
              strokeDashoffset={dashOffset}
              opacity={strokeOpacity}
            />
          </svg>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: scale.body * 0.75,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: scale.micro * 0.7 }}>
              <Mark ctx={ctx} size={34} />
              <Text ctx={ctx} variant="micro" color={theme.colors.accent} style={{ fontFamily: theme.fonts.mono }}>
                {props.eyebrow}
              </Text>
            </div>
            <div
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: scale.micro * 0.85,
                letterSpacing: '0.14em',
                color: theme.colors.accentInk,
                backgroundColor: theme.colors.accent,
                padding: '6px 12px',
                borderRadius: 6,
                fontWeight: 700,
              }}
            >
              {props.badge}
            </div>
          </div>

          <Text ctx={ctx} variant="title" style={{ marginBottom: scale.micro * 0.6 }}>
            {props.title}
          </Text>
          <Text ctx={ctx} variant="body" color={theme.colors.textMuted}>
            {props.subtitle}
          </Text>
        </div>
      </SceneBody>
    </Frame>
  );
};

// ── 2. Interactive Spec (Live edit + button press + live Paper preview) ──
type InteractiveSpecProps = z.infer<typeof interactiveSpecSchema>;

export const InteractiveSpec: React.FC<{ props: InteractiveSpecProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const safe = safeArea(theme, ctx.width, ctx.height);
  const vertical = ctx.height > ctx.width;
  const paper = THEMES.paper!;

  const enterP = EASE.out(progress(frame, 0, 18));
  const typeP = clamp((frame - 28) / 34);
  const clickMoveP = EASE.inOut(progress(frame, 66, 20));
  const clickPress = frame >= 88 && frame <= 95;
  const renderedP = EASE.out(progress(frame, 95, 22));
  const previewMorph = EASE.inOut(progress(frame, 98, 28));
  const mascotP = EASE.backOut(progress(frame, 108, 20));

  // Typing replacement on target line
  const lineRaw = props.codeLines[props.editLineIndex] ?? props.editBefore;
  const typedLen = Math.round(typeP * props.editAfter.length);
  const activeToken =
    frame < 28
      ? props.editBefore
      : typeP < 1
        ? props.editAfter.slice(0, typedLen)
        : props.editAfter;
  const showCaret = frame >= 24 && frame <= 66 && Math.floor(frame / 6) % 2 === 0;

  // Pointer coordinates aligned to SceneBody centered layout
  const editY = ctx.height * 0.345 + props.editLineIndex * (scale.caption * 1.15);
  const editX = safe.x + safe.width * 0.48;
  const btnX = safe.x + safe.width - scale.body * 2.2;
  const btnY = ctx.height * 0.228;

  const p0X = safe.x + safe.width * 0.85;
  const p0Y = safe.top + safe.height * 0.52;
  const moveToLine = EASE.inOut(progress(frame, 8, 18));
  const pointerX =
    frame < 66
      ? p0X + (editX - p0X) * moveToLine
      : editX + (btnX - editX) * clickMoveP;
  const pointerY =
    frame < 66
      ? p0Y + (editY - p0Y) * moveToLine
      : editY + (btnY - editY) * clickMoveP;
  const pointerVisible = frame >= 8 && frame <= 130 ? (frame > 116 ? 1 - (frame - 116) / 14 : 1) : 0;

  const previewRevealPct = previewMorph * 100;

  return (
    <Frame ctx={ctx}>
      <SceneBody ctx={ctx} align="center" gap={scale.body * 0.65}>
        <div
          style={{
            display: 'flex',
            flexDirection: vertical ? 'column' : 'row',
            gap: scale.body * 0.65,
            opacity: enterP,
            transform: `translateY(${(1 - enterP) * 18}px)`,
          }}
        >
          {/* Code editor card */}
          <div
            style={{
              flex: 1,
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.line}`,
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
            }}
          >
            {/* Editor titlebar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: `${scale.micro * 0.7}px ${scale.body * 0.7}px`,
                borderBottom: `1px solid ${theme.colors.line}`,
                backgroundColor: theme.colors.surfaceAlt,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 99,
                    backgroundColor: frame >= 95 ? theme.colors.success : theme.colors.accent,
                  }}
                />
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: scale.micro * 0.9,
                    color: theme.colors.textMuted,
                  }}
                >
                  {props.filename}
                </span>
              </div>

              <div
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: scale.micro * 0.85,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '8px 16px',
                  borderRadius: 8,
                  backgroundColor: frame >= 95 ? theme.colors.success : theme.colors.accent,
                  color: theme.colors.accentInk,
                  transform: `scale(${clickPress ? 0.94 : 1})`,
                }}
              >
                {frame >= 95 ? 'Rendered' : props.actionLabel}
              </div>
            </div>

            {/* Code lines */}
            <div style={{ padding: `${scale.body * 0.65}px ${scale.body * 0.75}px` }}>
              {props.codeLines.map((line, idx) => {
                const isEdited = idx === props.editLineIndex;
                const displayLine = isEdited && line.includes(props.editBefore)
                  ? line.replace(props.editBefore, activeToken)
                  : line;
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: scale.micro * 0.8,
                      fontFamily: theme.fonts.mono,
                      fontSize: scale.caption * 0.92,
                      lineHeight: 1.55,
                      padding: '3px 10px',
                      borderRadius: 6,
                      backgroundColor: isEdited && frame >= 24 && frame < 95 ? theme.colors.accentSoft : 'transparent',
                      color: isEdited ? theme.colors.text : theme.colors.textMuted,
                    }}
                  >
                    <span style={{ color: theme.colors.textFaint, width: 22, textAlign: 'right', flexShrink: 0 }}>
                      {idx + 1}
                    </span>
                    <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                      {displayLine}
                      {isEdited && showCaret ? (
                        <span
                          style={{
                            display: 'inline-block',
                            width: 3,
                            height: '1em',
                            backgroundColor: theme.colors.accent,
                            verticalAlign: 'middle',
                            marginLeft: 2,
                          }}
                        />
                      ) : null}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live output preview card */}
          <div
            style={{
              flex: 1,
              position: 'relative',
              borderRadius: 16,
              overflow: 'hidden',
              border: `1px solid ${renderedP > 0.5 ? paper.colors.lineStrong : theme.colors.line}`,
              minHeight: vertical ? scale.display * 2.25 : scale.display * 2.4,
              boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
            }}
          >
            {/* Base Noir preview */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: theme.colors.bgAlt,
                padding: `${scale.body * 0.8}px`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: theme.fonts.mono, fontSize: scale.micro * 0.85, color: theme.colors.accent }}>
                  PREVIEW · NOIR
                </span>
                <span style={{ fontFamily: theme.fonts.mono, fontSize: scale.micro * 0.85, color: theme.colors.textFaint }}>
                  00:{String(Math.floor(frame / 3)).padStart(2, '0')} · 30FPS
                </span>
              </div>
              <Text ctx={ctx} variant="title">
                {props.previewTitle}
              </Text>
              <Text ctx={ctx} variant="caption" color={theme.colors.textMuted}>
                {props.previewSubtitle}
              </Text>
            </div>

            {/* Live morphed Paper preview clipped from left to right */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: paper.colors.bg,
                padding: `${scale.body * 0.8}px`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                clipPath: `inset(0 ${100 - previewRevealPct}% 0 0)`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: theme.fonts.mono, fontSize: scale.micro * 0.85, color: paper.colors.accent, fontWeight: 700 }}>
                  LIVE · PAPER
                </span>
                <span style={{ fontFamily: theme.fonts.mono, fontSize: scale.micro * 0.85, color: paper.colors.textMuted }}>
                  SYNCED · 30FPS
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: paper.fonts.display,
                      fontSize: scale.title * 0.92,
                      lineHeight: 0.98,
                      color: paper.colors.text,
                    }}
                  >
                    It already <span style={{ color: paper.colors.accent, fontStyle: 'italic' }}>works.</span>
                  </div>
                </div>
                {props.mascotPose ? (
                  <div
                    style={{
                      opacity: mascotP,
                      transform: `translateY(${(1 - mascotP) * 14}px) scale(${0.92 + 0.08 * mascotP})`,
                    }}
                  >
                    <Mascot ctx={{ ...ctx, theme: paper }} pose={props.mascotPose} size={150} flip />
                  </div>
                ) : null}
              </div>

              <div style={{ fontFamily: paper.fonts.sans, fontSize: scale.caption, color: paper.colors.textMuted }}>
                {props.previewSubtitle}
              </div>
            </div>
          </div>
        </div>
      </SceneBody>

      <CursorPointer x={pointerX} y={pointerY} pressed={clickPress} opacity={pointerVisible} />
    </Frame>
  );
};

// ── 3. Scrub Compare (Before/After 5:1 whip-and-sweep slider) ─────────────
type ScrubCompareProps = z.infer<typeof scrubCompareSchema>;

export const ScrubCompare: React.FC<{ props: ScrubCompareProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const paper = THEMES.paper!;
  const p = clamp(frame / Math.max(1, ctx.durationInFrames - 1));

  // 5:1 speed contrast scrub curve: rest -> slight pull -> fast whip -> settle -> slow sweep -> hold
  let splitPct = 10;
  let handleStretch = 1;
  if (p < 0.07) {
    splitPct = 10;
  } else if (p < 0.11) {
    const t = (p - 0.07) / 0.04;
    splitPct = 10 - 3.5 * EASE.out(t);
  } else if (p < 0.19) {
    const t = (p - 0.11) / 0.08;
    splitPct = 6.5 + (78 - 6.5) * EASE.out(t);
    handleStretch = 1 + 0.15 * Math.sin(t * Math.PI);
  } else if (p < 0.25) {
    const t = (p - 0.19) / 0.06;
    splitPct = 78 - 6 * EASE.inOut(t);
  } else if (p < 0.58) {
    const t = (p - 0.25) / 0.33;
    splitPct = 72 - (72 - 46) * EASE.inOut(t);
  } else {
    splitPct = 46;
  }

  const headIn = EASE.out(progress(frame, 0, 18));
  const timelineTracks = [
    { label: 'V1', blocks: [{ w: '32%', c: '#5c3b36' }, { w: '44%', c: '#6e4740' }] },
    { label: 'V2', blocks: [{ w: '24%', c: '#4a4742' }, { w: '38%', c: '#a33b2d' }, { w: '22%', c: '#4a4742' }] },
    { label: 'A1', blocks: [{ w: '56%', c: '#3f5043' }, { w: '28%', c: '#a33b2d' }] },
    { label: 'SUB', blocks: [{ w: '19%', c: '#5e5648' }, { w: '25%', c: '#5e5648' }, { w: '29%', c: '#a33b2d' }] },
  ];

  return (
    <Frame ctx={ctx}>
      <SceneBody ctx={ctx} align="center" gap={scale.body * 0.6}>
        <div style={{ opacity: headIn, transform: `translateY(${(1 - headIn) * 14}px)` }}>
          <Text ctx={ctx} variant="heading">
            {props.heading}
          </Text>
        </div>

        {/* Comparison stage */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: ctx.height > ctx.width ? ctx.height * 0.46 : ctx.height * 0.56,
            borderRadius: 18,
            overflow: 'hidden',
            border: `1px solid ${theme.colors.line}`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
          }}
        >
          {/* BEFORE layer (Manual NLE mess) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#1b1a19',
              padding: scale.body * 0.85,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: scale.micro * 0.9,
                  letterSpacing: '0.14em',
                  color: theme.colors.danger,
                  fontWeight: 700,
                }}
              >
                {props.beforeLabel}
              </span>
              <span style={{ fontFamily: theme.fonts.mono, fontSize: scale.micro * 0.85, color: theme.colors.textFaint }}>
                4 TIMELINES
              </span>
            </div>

            <div>
              <div style={{ fontFamily: theme.fonts.display, fontSize: scale.heading * 0.95, color: theme.colors.text }}>
                {props.beforeTitle}
              </div>
              <div style={{ marginTop: scale.body * 0.55, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {timelineTracks.map((track) => (
                  <div key={track.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontFamily: theme.fonts.mono, fontSize: scale.micro * 0.82, color: theme.colors.textFaint, width: 34 }}>
                      {track.label}
                    </span>
                    <div style={{ flex: 1, display: 'flex', gap: 8, height: 22 }}>
                      {track.blocks.map((b, bi) => (
                        <div
                          key={bi}
                          style={{
                            width: b.w,
                            height: '100%',
                            borderRadius: 4,
                            backgroundColor: b.c,
                            border: '1px solid rgba(255,255,255,0.08)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {props.beforeStats.map((stat) => (
                <div
                  key={stat}
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: scale.micro * 0.82,
                    color: theme.colors.textMuted,
                    backgroundColor: 'rgba(224,82,60,0.12)',
                    border: '1px solid rgba(224,82,60,0.35)',
                    padding: '6px 12px',
                    borderRadius: 6,
                  }}
                >
                  {stat}
                </div>
              ))}
            </div>
          </div>

          {/* AFTER layer (Clean Paper single-spec world), clipped to slider x */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: paper.colors.bg,
              padding: scale.body * 0.85,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: paper.fonts.mono,
                  fontSize: scale.micro * 0.9,
                  letterSpacing: '0.14em',
                  color: paper.colors.accent,
                  fontWeight: 700,
                }}
              >
                {props.afterLabel}
              </span>
              <span style={{ fontFamily: paper.fonts.mono, fontSize: scale.micro * 0.85, color: paper.colors.success, fontWeight: 700 }}>
                SYNCED
              </span>
            </div>

            <div>
              <div style={{ fontFamily: paper.fonts.display, fontSize: scale.heading * 0.95, color: paper.colors.text }}>
                {props.afterTitle}
              </div>

              {/* Clean 1-spec -> 4-format output grid */}
              <div
                style={{
                  marginTop: scale.body * 0.55,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 10,
                }}
              >
                {props.formats.map((fmt) => (
                  <div
                    key={fmt}
                    style={{
                      backgroundColor: paper.colors.surface,
                      border: `1.5px solid ${paper.colors.lineStrong}`,
                      borderRadius: 10,
                      padding: '14px 8px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontFamily: paper.fonts.mono, fontSize: scale.caption * 0.85, fontWeight: 700, color: paper.colors.text }}>
                      {fmt}
                    </div>
                    <div style={{ fontFamily: paper.fonts.mono, fontSize: scale.micro * 0.72, color: paper.colors.success, marginTop: 4 }}>
                      READY
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {props.afterStats.map((stat) => (
                <div
                  key={stat}
                  style={{
                    fontFamily: paper.fonts.mono,
                    fontSize: scale.micro * 0.82,
                    color: paper.colors.text,
                    backgroundColor: paper.colors.surface,
                    border: `1px solid ${paper.colors.lineStrong}`,
                    padding: '6px 12px',
                    borderRadius: 6,
                    fontWeight: 600,
                  }}
                >
                  {stat}
                </div>
              ))}
            </div>
          </div>

          {/* Vertical divider + weighted circular scrub handle */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${splitPct}%`,
              width: 3,
              backgroundColor: theme.colors.accent,
              transform: 'translateX(-1.5px)',
              boxShadow: '0 0 18px rgba(0,0,0,0.45)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: 44,
                height: 44,
                borderRadius: 99,
                backgroundColor: theme.colors.accent,
                border: `3px solid ${theme.colors.bg}`,
                transform: `translate(-50%, -50%) scaleX(${handleStretch})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
              }}
            >
              <span style={{ fontFamily: theme.fonts.mono, fontSize: 16, fontWeight: 700, color: theme.colors.accentInk }}>
                ‹›
              </span>
            </div>
          </div>
        </div>
      </SceneBody>
    </Frame>
  );
};

// ── 4. Pipeline Converge (Bezier source merge + live voice waveform) ───────
type PipelineConvergeProps = z.infer<typeof pipelineConvergeSchema>;

export const PipelineConverge: React.FC<{ props: PipelineConvergeProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const t = clamp(frame / Math.max(1, ctx.durationInFrames - 1));

  const headIn = EASE.out(progress(frame, 0, 18));
  const conv = EASE.inOut(clamp((t - 0.62) / 0.24)); // Nodes merge into hub
  const erase = EASE.out(clamp((t - 0.84) / 0.1));
  const hubPulse = t >= 0.78 && t <= 0.88 ? 1 + 0.1 * Math.sin(((t - 0.78) / 0.1) * Math.PI) : 1;
  const outputsIn = EASE.backOut(clamp((t - 0.74) / 0.14));

  // Analytical SVG coordinate space (900 x 720)
  const vw = 900;
  const vh = 720;
  const hubX = 720;
  const hubY = 360;
  const laneYs = [120, 280, 440, 600];

  return (
    <Frame ctx={ctx}>
      <SceneBody ctx={ctx} align="center" gap={scale.body * 0.55}>
        <div style={{ opacity: headIn, transform: `translateY(${(1 - headIn) * 14}px)` }}>
          <Text ctx={ctx} variant="heading">
            {props.heading}
          </Text>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: ctx.height > ctx.width ? ctx.height * 0.48 : ctx.height * 0.58,
            backgroundColor: theme.colors.bgAlt,
            border: `1px solid ${theme.colors.line}`,
            borderRadius: 18,
            overflow: 'hidden',
          }}
        >
          <svg
            viewBox={`0 0 ${vw} ${vh}`}
            preserveAspectRatio="xMidYMid meet"
            style={{ width: '100%', height: '100%', display: 'block' }}
          >
            {props.sources.map((src, i) => {
              const y = laneYs[i % laneYs.length]!;
              const p0: [number, number] = [30, y];
              const p1: [number, number] = [360, y];
              const p2: [number, number] = [440, hubY];
              const p3: [number, number] = [hubX, hubY];
              const pathD = `M ${p0[0]},${p0[1]} L 240,${y} C ${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`;

              const draw = EASE.out(clamp((t - (0.04 + i * 0.045)) / 0.18));
              const approxLen = 780;
              const dashOffset = erase > 0 ? -erase * approxLen : approxLen * (1 - draw);

              // Flowing gold packet along the curve (2 integer cycles)
              const pkPhase = clamp((t - 0.1) / 0.62);
              const pkCycle = (pkPhase * 2 + i * 0.14) % 1;
              const pkPos = cubicBezierPoint([240, y], p1, p2, p3, pkCycle);
              const pkOpacity = t >= 0.1 && t <= 0.74 ? 1 - Math.abs(pkCycle - 0.5) * 0.7 : 0;

              // Source node position & 3-stage suction shrink (vanishes cleanly inside hub)
              const nodeT = clamp(conv);
              const nodePos = nodeT <= 0 ? [150, y] : cubicBezierPoint([150, y], [320, y], p2, p3, nodeT);
              const nodeScale = nodeT < 0.7 ? 1 - 0.55 * (nodeT / 0.7) : Math.max(0, 0.45 * (1 - (nodeT - 0.7) / 0.2));

              return (
                <g key={src.label}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={theme.colors.lineStrong}
                    strokeWidth="3"
                    strokeDasharray={approxLen}
                    strokeDashoffset={dashOffset}
                    opacity={0.75}
                  />

                  {pkOpacity > 0.02 ? (
                    <circle cx={pkPos[0]} cy={pkPos[1]} r="7" fill={theme.colors.accent} opacity={pkOpacity} />
                  ) : null}

                  {nodeScale > 0.02 ? (
                    <g transform={`translate(${nodePos[0]}, ${nodePos[1]}) scale(${nodeScale})`}>
                      <rect
                        x="-126"
                        y="-46"
                        width="252"
                        height="92"
                        rx="12"
                        fill={theme.colors.surface}
                        stroke={src.waveform ? theme.colors.accent : theme.colors.line}
                        strokeWidth="2"
                      />
                      <text
                        x="-106"
                        y="-10"
                        fill={theme.colors.accent}
                        fontSize="16"
                        fontFamily={theme.fonts.mono}
                        fontWeight="700"
                        letterSpacing="2"
                      >
                        {src.tag}
                      </text>
                      <text
                        x="-106"
                        y="22"
                        fill={theme.colors.text}
                        fontSize="24"
                        fontFamily={theme.fonts.sans}
                        fontWeight="700"
                      >
                        {src.label}
                      </text>

                      {/* Live rolling voice waveform inside VOICE AI card */}
                      {src.waveform
                        ? Array.from({ length: 16 }).map((_, bi) => {
                            const sampleT = frame - (15 - bi) * 1.6;
                            const env = 0.55 + 0.45 * Math.sin(sampleT * 0.14);
                            const n = 0.35 + 0.65 * Math.abs(noise1D(sampleT * 0.35, bi + 3));
                            const h = Math.max(6, 42 * env * n);
                            return (
                              <rect
                                key={bi}
                                x={26 + bi * 6}
                                y={-h / 2 + 4}
                                width="3.5"
                                height={h}
                                rx="2"
                                fill={theme.colors.accent}
                                opacity={0.9}
                              />
                            );
                          })
                        : null}
                    </g>
                  ) : null}
                </g>
              );
            })}

            {/* Central opaque Noir Engine hub */}
            <g transform={`translate(${hubX}, ${hubY}) scale(${hubPulse})`}>
              <circle r="76" fill={theme.colors.surface} stroke={theme.colors.accent} strokeWidth="3.5" />
              <text
                x="0"
                y="108"
                textAnchor="middle"
                fill={theme.colors.textMuted}
                fontSize="18"
                fontFamily={theme.fonts.mono}
                fontWeight="700"
                letterSpacing="3"
              >
                {props.hubLabel}
              </text>
            </g>
          </svg>

          {/* Center hexagonal Mark overlay aligned to hub (720/900 = 80%, 360/720 = 50%) */}
          <div
            style={{
              position: 'absolute',
              left: '80%',
              top: '50%',
              transform: `translate(-50%, -50%) scale(${hubPulse})`,
              pointerEvents: 'none',
            }}
          >
            <Mark ctx={ctx} size={64} />
          </div>
        </div>

        {/* Output pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 12,
            opacity: outputsIn,
            transform: `translateY(${(1 - outputsIn) * 12}px)`,
          }}
        >
          {props.outputs.map((out) => (
            <div
              key={out}
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: scale.micro * 0.9,
                letterSpacing: '0.12em',
                color: theme.colors.accentInk,
                backgroundColor: theme.colors.accent,
                padding: '8px 16px',
                borderRadius: 8,
                fontWeight: 700,
              }}
            >
              {out}
            </div>
          ))}
        </div>
      </SceneBody>
    </Frame>
  );
};

// ── 5. Theme Sweep (15-degree diagonal Paper <-> Noir in-place morph) ────
type ThemeSweepProps = z.infer<typeof themeSweepSchema>;

const ThemeRepoSurface: React.FC<{
  props: ThemeSweepProps;
  ctx: ShotContext;
  palette: (typeof THEMES)['noir'];
  isToggled: boolean;
  checksReady: number;
  mascotOpacity: number;
}> = ({ props, ctx, palette, isToggled, checksReady, mascotOpacity }) => {
  const scale = typeScaleFor(palette, ctx.width, ctx.height);

  return (
    <Frame ctx={{ ...ctx, theme: palette }}>
      <SceneBody ctx={{ ...ctx, theme: palette }} align="center" gap={scale.body * 0.7}>
        <div
          style={{
            backgroundColor: palette.colors.surface,
            border: `1.5px solid ${palette.colors.lineStrong}`,
            borderRadius: 20,
            padding: `${scale.body * 1.1}px ${scale.body}px`,
            boxShadow: palette.dark ? '0 26px 64px rgba(0,0,0,0.65)' : '0 22px 52px rgba(19,17,15,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: scale.body * 0.7,
          }}
        >
          {/* Header + interactive theme toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span
              style={{
                fontFamily: palette.fonts.mono,
                fontSize: scale.micro * 0.86,
                color: palette.colors.textMuted,
              }}
            >
              {props.repoLabel}
            </span>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 10px',
                borderRadius: 99,
                backgroundColor: palette.colors.surfaceAlt,
                border: `1px solid ${palette.colors.lineStrong}`,
              }}
            >
              <span
                style={{
                  fontFamily: palette.fonts.mono,
                  fontSize: scale.micro * 0.78,
                  color: palette.colors.accent,
                  fontWeight: 700,
                }}
              >
                {palette.dark ? 'NOIR' : 'PAPER'}
              </span>
              <div
                style={{
                  width: 44,
                  height: 24,
                  borderRadius: 99,
                  backgroundColor: isToggled ? palette.colors.accent : palette.colors.line,
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 3,
                    left: isToggled ? 23 : 3,
                    width: 18,
                    height: 18,
                    borderRadius: 99,
                    backgroundColor: palette.colors.surface,
                  }}
                />
              </div>
            </div>
          </div>

          <Text ctx={{ ...ctx, theme: palette }} variant="title">
            {props.headline}
          </Text>

          <Text ctx={{ ...ctx, theme: palette }} variant="body" color={palette.colors.textMuted}>
            {props.subline}
          </Text>

          {/* Status check pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {props.checks.map((chk, idx) => {
              const active = checksReady > idx;
              return (
                <div
                  key={chk}
                  style={{
                    fontFamily: palette.fonts.mono,
                    fontSize: scale.micro * 0.82,
                    padding: '7px 14px',
                    borderRadius: 8,
                    border: `1px solid ${active ? palette.colors.success : palette.colors.line}`,
                    backgroundColor: active ? 'rgba(159,191,106,0.14)' : palette.colors.surfaceAlt,
                    color: active ? palette.colors.success : palette.colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  {active ? `✓ ${chk}` : chk}
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: scale.micro * 0.6,
              borderTop: `1px solid ${palette.colors.line}`,
            }}
          >
            <span
              style={{
                fontFamily: palette.fonts.mono,
                fontSize: scale.caption * 0.88,
                color: palette.colors.accent,
              }}
            >
              $ {props.command}
            </span>
            {props.mascotPose && mascotOpacity > 0.02 ? (
              <div style={{ opacity: mascotOpacity, transform: `scale(${0.92 + 0.08 * mascotOpacity})` }}>
                <Mascot ctx={{ ...ctx, theme: palette }} pose={props.mascotPose} size={135} />
              </div>
            ) : null}
          </div>
        </div>
      </SceneBody>
    </Frame>
  );
};

export const ThemeSweep: React.FC<{ props: ThemeSweepProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const basePalette = THEMES[props.fromTheme]!;
  const targetPalette = THEMES[props.toTheme]!;
  const safe = safeArea(basePalette, ctx.width, ctx.height);
  const scale = typeScaleFor(basePalette, ctx.width, ctx.height);

  const sweepP = EASE.inOut(progress(frame, 46, 56));
  const isToggled = frame >= 42;
  const clickPress = frame >= 38 && frame <= 45;
  const checksReady = frame < 105 ? 0 : frame < 120 ? 1 : frame < 135 ? 2 : 3;
  const mascotP = EASE.backOut(progress(frame, 118, 22));

  // 15-degree diagonal sweep polygon across full viewport (-30% -> 140%)
  const edge = -30 + sweepP * 170;
  const tilt = 18;
  const topRight = edge;
  const bottomRight = edge - tilt;
  const clipPoly =
    sweepP <= 0.001
      ? 'polygon(120% 0%, 120% 0%, 120% 100%, 120% 100%)'
      : sweepP >= 0.999
        ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
        : `polygon(${100 - topRight}% 0%, 100% 0%, 100% 100%, ${100 - bottomRight}% 100%)`;

  const toggleX = safe.x + safe.width - scale.body * 2.2;
  const toggleY = safe.top + safe.height * 0.28;
  const ptrMove = EASE.inOut(progress(frame, 10, 24));
  const ptrX = safe.x + safe.width * 0.35 + (toggleX - (safe.x + safe.width * 0.35)) * ptrMove;
  const ptrY = safe.top + safe.height * 0.55 + (toggleY - (safe.top + safe.height * 0.55)) * ptrMove;
  const ptrOp = frame >= 8 && frame <= 60 ? (frame > 48 ? 1 - (frame - 48) / 12 : 1) : 0;

  return (
    <AbsoluteFill>
      <ThemeRepoSurface
        props={props}
        ctx={ctx}
        palette={basePalette}
        isToggled={isToggled}
        checksReady={checksReady}
        mascotOpacity={0}
      />

      <AbsoluteFill style={{ clipPath: clipPoly }}>
        <ThemeRepoSurface
          props={props}
          ctx={ctx}
          palette={targetPalette}
          isToggled={isToggled}
          checksReady={checksReady}
          mascotOpacity={mascotP}
        />
      </AbsoluteFill>

      {/* Warm twilight core line along the sweeping boundary */}
      {sweepP > 0.01 && sweepP < 0.99 ? (
        <div
          style={{
            position: 'absolute',
            top: '-10%',
            bottom: '-10%',
            left: `${100 - edge + tilt * 0.5}%`,
            width: 6,
            transform: 'rotate(10deg)',
            background: `linear-gradient(180deg, transparent, ${targetPalette.colors.accent}, #ffffff, ${targetPalette.colors.accent}, transparent)`,
            boxShadow: `0 0 28px ${targetPalette.colors.accent}`,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      <CursorPointer x={ptrX} y={ptrY} pressed={clickPress} opacity={ptrOp} />
    </AbsoluteFill>
  );
};

// ── 6. Launch Finale (Crane + 4-way group photo + stage spotlight + gold dust)
type LaunchFinaleProps = z.infer<typeof launchFinaleSchema>;

export const LaunchFinale: React.FC<{ props: LaunchFinaleProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const safe = safeArea(theme, ctx.width, ctx.height);
  const vertical = ctx.height > ctx.width;

  const craneP = EASE.out(progress(frame, 0, 42));
  const rotX = (1 - craneP) * 4.5;
  const camScale = 1.06 - 0.06 * craneP + 0.02 * progress(frame, 42, Math.max(1, ctx.durationInFrames - 42));

  const stageSpot = EASE.out(progress(frame, 28, 28));
  const stepBack = EASE.inOut(progress(frame, 42, 18));
  const heroIn = EASE.backOut(progress(frame, 30, 24));
  const ruleW = EASE.out(progress(frame, 48, 22));
  const ctaIn = EASE.out(progress(frame, 54, 20));

  // Perimeter slots surrounding the center stage (never colliding with center lockup)
  const slots = vertical
    ? [
        { x: 0.14, y: 0.12, fx: -360, fy: -240, rot: -4 },
        { x: 0.72, y: 0.12, fx: 360, fy: -240, rot: 4 },
        { x: 0.08, y: 0.25, fx: -420, fy: -40, rot: -3 },
        { x: 0.76, y: 0.25, fx: 420, fy: -40, rot: 3 },
        { x: 0.14, y: 0.74, fx: -360, fy: 260, rot: 3 },
        { x: 0.72, y: 0.74, fx: 360, fy: 260, rot: -3 },
      ]
    : [
        { x: 0.09, y: 0.16, fx: -400, fy: -200, rot: -4 },
        { x: 0.78, y: 0.16, fx: 400, fy: -200, rot: 4 },
        { x: 0.06, y: 0.45, fx: -460, fy: 0, rot: -3 },
        { x: 0.81, y: 0.45, fx: 460, fy: 0, rot: 3 },
        { x: 0.11, y: 0.74, fx: -380, fy: 220, rot: 3 },
        { x: 0.76, y: 0.74, fx: 380, fy: 220, rot: -3 },
      ];

  return (
    <Frame ctx={ctx}>
      {/* Warm keynote spotlight behind center lockup */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: stageSpot * 0.85,
          background:
            'radial-gradient(circle at 50% 48%, rgba(242,164,31,0.18) 0%, rgba(242,164,31,0.05) 36%, rgba(0,0,0,0) 68%)',
          pointerEvents: 'none',
        }}
      />

      {/* 16 deterministic floating gold dust motes */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        {Array.from({ length: 16 }).map((_, idx) => {
          const x = (0.12 + 0.76 * hash01(idx * 101 + 11)) * ctx.width;
          const baseY = (0.2 + 0.6 * hash01(idx * 101 + 23)) * ctx.height;
          const drift = frame * (0.45 + hash01(idx * 101 + 37) * 0.55);
          const y = baseY - drift;
          const size = 2.6 + hash01(idx * 101 + 53) * 2.2;
          const op = (0.28 + 0.42 * hash01(idx * 101 + 71)) * stageSpot;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: size,
                height: size,
                borderRadius: 99,
                backgroundColor: theme.colors.accent,
                opacity: op,
              }}
            />
          );
        })}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          transform: `perspective(1400px) rotateX(${rotX}deg) scale(${camScale})`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* Flying group-photo feature cards */}
        {props.cards.slice(0, 6).map((card, i) => {
          const slot = slots[i % slots.length]!;
          const cardIn = EASE.backOut(progress(frame, 4 + i * 3, 18));
          const tx = (1 - cardIn) * slot.fx;
          const ty = (1 - cardIn) * slot.fy;
          const cardOpacity = cardIn * (1 - stepBack * 0.46);
          return (
            <div
              key={`${card.tag}-${i}`}
              style={{
                position: 'absolute',
                left: safe.x + safe.width * slot.x,
                top: safe.top + safe.height * slot.y,
                transform: `translate(${tx}px, ${ty}px) rotate(${slot.rot}deg) scale(${0.92 + 0.08 * cardIn})`,
                opacity: cardOpacity,
                backgroundColor: theme.colors.surface,
                border: `1px solid ${theme.colors.line}`,
                borderRadius: 12,
                padding: '12px 16px',
                minWidth: vertical ? 210 : 220,
                boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
              }}
            >
              <div style={{ fontFamily: theme.fonts.mono, fontSize: scale.micro * 0.76, color: theme.colors.accent, letterSpacing: '0.14em' }}>
                {card.tag}
              </div>
              <div style={{ fontFamily: theme.fonts.sans, fontSize: scale.caption * 0.9, fontWeight: 600, color: theme.colors.text, marginTop: 3 }}>
                {card.title}
              </div>
            </div>
          );
        })}

        {/* Center hero lockup + mascot + CTA */}
        <SceneBody ctx={ctx} align="center" gap={scale.body * 0.55}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: scale.body * 0.5,
            }}
          >
            {props.mascotPose ? (
              <div style={{ opacity: heroIn, transform: `translateY(${(1 - heroIn) * 18}px) scale(${0.92 + 0.08 * heroIn})` }}>
                <Mascot ctx={ctx} pose={props.mascotPose} size={vertical ? 230 : 190} />
              </div>
            ) : null}

            <Wordmark ctx={ctx} showAt={32} size="title" align="center" />

            <div
              style={{
                width: `${ruleW * 240}px`,
                height: 2,
                backgroundColor: theme.colors.accent,
                opacity: ruleW,
              }}
            />

            <div style={{ opacity: ctaIn, transform: `translateY(${(1 - ctaIn) * 10}px)` }}>
              <Text ctx={ctx} variant="body" color={theme.colors.textMuted} align="center">
                {props.line}
              </Text>
            </div>

            <div
              style={{
                opacity: ctaIn,
                transform: `translateY(${(1 - ctaIn) * 10}px)`,
                backgroundColor: theme.colors.accent,
                color: theme.colors.accentInk,
                fontFamily: theme.fonts.sans,
                fontSize: scale.body * 0.92,
                fontWeight: 700,
                padding: `${scale.micro * 0.75}px ${scale.body * 1.1}px`,
                borderRadius: 10,
                boxShadow: '0 12px 32px rgba(242,164,31,0.28)',
              }}
            >
              {props.cta}
            </div>

            <div style={{ opacity: ctaIn }}>
              <Text ctx={ctx} variant="micro" color={theme.colors.textMuted} style={{ fontFamily: theme.fonts.mono }}>
                {props.handle}
              </Text>
            </div>
          </div>
        </SceneBody>
      </AbsoluteFill>
    </Frame>
  );
};
