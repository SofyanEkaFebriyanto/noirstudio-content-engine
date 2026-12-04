/**
 * Caption layer. Rendered above every scene at the film level, so a scene
 * never has to know whether captions exist.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { ShotContext } from '../engine/theme';
import { captionBand, safeArea, typeScaleFor } from '../engine/theme';
import type { CaptionLine } from '../engine/captions';
import { EASE } from '../engine/ease';
import { isStill } from '../engine/motion';
import { progress } from '../engine/math';

type Props = {
  ctx: ShotContext;
  lines: CaptionLine[];
  style: 'kinetic' | 'plain' | 'burned';
};

export const Captions: React.FC<Props> = ({ ctx, lines, style }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const safe = safeArea(theme, ctx.width, ctx.height);
  const band = captionBand(theme, ctx.width, ctx.height);

  const active = lines.find((line) => frame >= line.from && frame < line.to);
  if (!active) return null;

  const inP = EASE.out(progress(frame, active.from, 8));
  const outP = 1 - progress(frame, active.to - 6, 6);
  // A burned subtitle does not fade: in the still preset it is simply there
  // for the whole line, like the reference videos.
  const opacity = isStill(ctx) ? 1 : Math.min(inP, outP);

  const words = active.text.split(' ');
  // For long lines, dim words that are not the current one — a cheap karaoke
  // effect that works without per-word timings.
  const focusIndex = Math.min(
    words.length - 1,
    Math.floor(((frame - active.from) / Math.max(1, active.to - active.from)) * words.length),
  );

  /*
   * `burned` — the Lampor subtitle. No box, no border, no karaoke: white
   * bold sans centered at the bottom with a drop shadow, sitting still for
   * the whole line. The speaker label rides above it in small caps, because
   * a faceless silhouette cannot tell the viewer who is talking.
   */
  if (style === 'burned') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: safe.x,
            right: safe.x,
            bottom: band.bottomOffset,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: band.fontSize * 0.3,
            opacity,
          }}
        >
          {active.speaker ? (
            <div
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: band.fontSize * 0.62,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: theme.colors.accentAlt,
                textShadow: '0 2px 6px rgba(0,0,0,0.9)',
              }}
            >
              {active.speaker}
            </div>
          ) : null}
          <div
            style={{
              maxWidth: '92%',
              fontFamily: theme.fonts.sans,
              fontSize: band.fontSize,
              lineHeight: 1.3,
              fontWeight: 700,
              textAlign: 'center',
              color: '#ffffff',
              textShadow: '0 2px 8px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,0.9)',
            }}
          >
            {active.text}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: safe.x,
          right: safe.x,
          bottom: band.bottomOffset,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '100%',
            padding: `${band.fontSize * 0.36}px ${band.fontSize * 0.78}px`,
            background: theme.dark ? 'rgba(14,14,14,0.86)' : 'rgba(251,248,242,0.92)',
            border: `1px solid ${theme.colors.line}`,
            borderRadius: 10,
            boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
            backdropFilter: 'blur(2px)',
            opacity,
            transform: `translateY(${(1 - inP) * 10}px)`,
            fontFamily: theme.fonts.sans,
            fontSize: band.fontSize,
            lineHeight: 1.26,
            letterSpacing: '0.002em',
            fontWeight: 600,
            textAlign: 'center',
            color: theme.colors.text,
          }}
        >
          {style === 'kinetic' && active.to - active.from > 24
            ? words.map((word, index) => (
                <span
                  key={index}
                  style={{
                    color:
                      index === focusIndex
                        ? theme.colors.accent
                        : index < focusIndex
                          ? theme.colors.text
                          : theme.colors.textMuted,
                    transition: 'none',
                  }}
                >
                  {word}
                  {index < words.length - 1 ? ' ' : ''}
                </span>
              ))
            : active.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};
