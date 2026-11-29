/**
 * Narrative shots — the reference-format shots.
 *
 * `silhouette-scene` is Lampor's still illustrated scene: flat-vector night,
 * fog, one amber light, a faceless silhouette. `diagram` is MitosGenZ's
 * whiteboard diagram: one big hand-lettered title, one full-frame
 * illustration, dashed-arrow callouts, an optional mini inset.
 *
 * Both are (near-)still by design: the picture holds and the narration does
 * the moving. In the `still` motion preset there is no entrance animation at
 * all; in the default preset the figure fades in slowly and the fog drifts.
 *
 * The illustration pipeline is seeded here, not bolted on later: `diagram`
 * takes either a media still (`src`, saved to footage/source/) or a
 * hand-authored SVG sketch (`sketch`) drawn in code — the same way the
 * mascot is data, not a render.
 */
import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import type { z } from 'zod';
import { Frame } from '../components/Frame';
import { SourceNote } from '../components/SourceNote';
import { footerAnchor, safeArea, typeScaleFor } from '../engine/theme';
import { enter, isStill } from '../engine/motion';
import type { ShotContext } from '../engine/theme';
import { diagramSchema, silhouetteSceneSchema } from './schemas';

/** Resolve a media id without throwing when the file is not synced yet. */
function safeMedia(ctx: ShotContext, id: string): string | null {
  try {
    return ctx.media(id);
  } catch {
    return null;
  }
}

/* ──────────────────────────── silhouette-scene ──────────────────────────── */

type SilhouetteSceneProps = z.infer<typeof silhouetteSceneSchema>;

/**
 * One faceless silhouette, drawn flat in near-black. The speaker is read
 * from the headwear and the posture — never from a face, because there is
 * no face. Coordinates are in a 200×200 box, feet at y=200.
 */
const Figure: React.FC<{ figure: SilhouetteSceneProps['figure'] }> = ({ figure }) => {
  const ink = '#050601';
  const common = { fill: ink };
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" style={{ width: '100%', height: '100%' }}>
      {figure === 'profile' ? (
        <g {...common}>
          {/* Head in profile, peci cap, neck, shoulders — one connected shape. */}
          <circle cx={100} cy={58} r={30} />
          <path d="M 72 44 Q 100 22 128 44 L 128 52 L 72 52 Z" />
          <rect x={88} y={82} width={24} height={24} />
          <path d="M 46 200 L 58 118 Q 100 96 142 118 L 154 200 Z" />
        </g>
      ) : null}
      {figure === 'standing' ? (
        <g {...common}>
          {/* Head, neck and torso connected; arms thick and touching the torso. */}
          <circle cx={100} cy={42} r={20} />
          <rect x={92} y={58} width={16} height={28} />
          <path d="M 100 22 Q 112 20 118 30 L 118 36 L 82 36 L 82 30 Q 88 20 100 22 Z" />
          <path d="M 62 200 L 68 92 Q 100 80 132 92 L 138 200 Z" />
          <rect x={50} y={92} width={14} height={68} rx={7} />
          <rect x={136} y={92} width={14} height={68} rx={7} />
        </g>
      ) : null}
      {figure === 'walking' ? (
        <g {...common}>
          <circle cx={100} cy={40} r={19} />
          <rect x={92} y={56} width={16} height={26} />
          <path d="M 64 140 L 70 90 Q 100 78 130 90 L 136 140 Z" />
          <path d="M 76 140 L 66 200 L 84 200 L 92 140 Z" />
          <path d="M 108 140 L 116 200 L 134 200 L 124 140 Z" />
        </g>
      ) : null}
      {figure === 'group' ? (
        <g {...common}>
          {/* Three villagers, heads at different heights, torsos just touching
              at the base — never one merged blob. */}
          <circle cx={44} cy={82} r={20} />
          <path d="M 12 200 L 20 132 Q 44 118 68 132 L 76 200 Z" />
          <circle cx={100} cy={58} r={24} />
          <path d="M 72 200 L 80 116 Q 100 100 120 116 L 128 200 Z" />
          <circle cx={158} cy={86} r={18} />
          <path d="M 130 200 L 136 136 Q 158 124 180 136 L 186 200 Z" />
        </g>
      ) : null}
      {figure === 'object' ? (
        <g {...common}>
          {/* Kentongan: the big drum on its stand, mallet leaning on it. */}
          <rect x={48} y={86} width={104} height={46} rx={22} />
          <rect x={62} y={132} width={10} height={68} />
          <rect x={128} y={132} width={10} height={68} />
          <path d="M 158 60 L 132 96" stroke={ink} strokeWidth={10} strokeLinecap="round" />
          <circle cx={100} cy={109} r={10} fill="#1d170b" />
        </g>
      ) : null}
      {figure === 'village' ? (
        <g {...common}>
          {/* Joglo roofs, a palm, the village line. */}
          <rect x={8} y={150} width={52} height={50} />
          <path d="M 2 150 L 34 122 L 66 150 Z" />
          <rect x={72} y={160} width={60} height={40} />
          <path d="M 66 160 L 102 128 L 138 160 Z" />
          <rect x={146} y={156} width={46} height={44} />
          <path d="M 142 156 L 169 132 L 196 156 Z" />
          <path d="M 176 156 Q 172 110 178 84" stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M 178 84 Q 158 66 142 74 M 178 84 Q 198 64 214 74 M 178 84 Q 168 60 156 56 M 178 84 Q 190 58 204 56" stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
};

export const SilhouetteScene: React.FC<{ props: SilhouetteSceneProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const safe = safeArea(theme, ctx.width, ctx.height);
  const still = isStill(ctx);

  const figureIn = enter(ctx, frame, 0, 30);
  // Fog drifts very slowly in the default preset; in `still` it is frozen.
  const fogX = still ? 0 : Math.sin(frame / 300) * 24;
  const fogOpacity = 0.1 + props.fog * 0.16;

  return (
    <Frame ctx={ctx}>
      {/* Night sky: warm dark gradient, darker toward the ground. */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${theme.colors.bgAlt} 0%, ${theme.colors.bg} 48%, #0a0703 100%)`,
        }}
      />
      {/* One light source. */}
      {props.glow === 'amber' ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 46% 34% at 62% 30%, rgba(222,140,64,0.42) 0%, rgba(222,140,64,0.12) 45%, rgba(222,140,64,0) 70%)`,
          }}
        />
      ) : null}
      {props.glow === 'moon' ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 30% 22% at 74% 20%, rgba(226,226,220,0.22) 0%, rgba(226,226,220,0) 70%)`,
          }}
        />
      ) : null}

      {/* Ground line. */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '20%',
          background: '#0a0703',
        }}
      />

      {/* The figure, standing on the ground line. Close-ups (profile,
          standing, walking) are large — Lampor holds a talking head for
          ~60% of its frames; wides (village, group) fill the width. */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '14%',
          width:
            props.figure === 'village'
              ? safe.width * 0.86
              : props.figure === 'group'
                ? safe.width * 0.62
                : safe.height * 0.72,
          height:
            props.figure === 'village'
              ? safe.height * 0.55
              : props.figure === 'group'
                ? safe.height * 0.6
                : safe.height * 0.72,
          transform: 'translateX(-50%)',
          opacity: figureIn,
        }}
      >
        <Figure figure={props.figure} />
      </div>

      {/* Fog bands. */}
      <div
        style={{
          position: 'absolute',
          left: '-10%',
          right: '-10%',
          bottom: '16%',
          height: '16%',
          background: `radial-gradient(ellipse at center, rgba(243,233,216,${fogOpacity}) 0%, rgba(243,233,216,0) 70%)`,
          transform: `translateX(${fogX}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '-10%',
          right: '-10%',
          bottom: '4%',
          height: '12%',
          background: `radial-gradient(ellipse at center, rgba(243,233,216,${fogOpacity * 0.7}) 0%, rgba(243,233,216,0) 70%)`,
          transform: `translateX(${-fogX * 0.6}px)`,
        }}
      />

      {/*
       * No text in the scene itself. The subtitle is the burned caption,
       * rendered by the film-level caption layer from `captions.extra`
       * (before VO exists) or from VO alignments (after `npm run vo`) —
       * with the speaker label above it. Drawing the line here too would
       * print it twice and collide with the figure, as the first stills
       * proved.
       */}
      <SourceNote ctx={ctx} source={props.source} />
    </Frame>
  );
};

/* ──────────────────────────── diagram ──────────────────────────── */

/** Hand-authored SVG sketches — the illustration seed. Ink strokes on paper. */
const Sketch: React.FC<{ kind: string; ink: string; wash: string }> = ({ kind, ink, wash }) => {
  // `fill="none"` lives on the svg so it inherits down; paths that need a
  // wash set their own fill (a spread `fill` plus an explicit `fill` on the
  // same element is a TS error).
  const stroke = { stroke: ink, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" fill="none" style={{ width: '100%', height: '100%' }}>
      {kind === 'cross-section' ? (
        <g>
          {/* Snow, earth, permafrost — three wavy bands. */}
          <path d="M 10 70 Q 100 58 200 68 T 390 64 L 390 110 Q 200 122 10 112 Z" fill="rgba(178,193,209,0.35)" {...stroke} />
          <path d="M 10 112 Q 100 104 200 114 T 390 108 L 390 170 Q 200 182 10 172 Z" fill="rgba(214,178,130,0.4)" {...stroke} />
          <path d="M 10 172 Q 100 164 200 174 T 390 168 L 390 240 Q 200 250 10 242 Z" fill="rgba(120,140,160,0.35)" {...stroke} />
          {/* A fish and a meat chunk stored under the ice. */}
          <path d="M 90 130 Q 110 118 130 130 Q 110 142 90 130 Z" {...stroke} />
          <path d="M 130 130 L 148 124" {...stroke} />
          <path d="M 250 200 Q 270 186 292 198 Q 276 214 250 200 Z" {...stroke} />
          {/* A stick figure standing on the snow. */}
          <circle cx={200} cy={34} r={10} {...stroke} />
          <path d="M 200 44 L 200 62 M 188 52 L 212 52 M 200 62 L 190 76 M 200 62 L 210 76" {...stroke} />
        </g>
      ) : null}
      {kind === 'bone-hut' ? (
        <g>
          {/* Dome of crossed bones. */}
          <path d="M 80 210 Q 200 40 320 210" {...stroke} />
          <path d="M 110 210 Q 200 70 290 210" {...stroke} />
          <path d="M 140 210 Q 200 100 260 210" {...stroke} />
          <path d="M 90 150 Q 200 110 310 150" {...stroke} />
          <path d="M 90 180 Q 200 150 310 180" {...stroke} />
          {/* Entrance + tusks at the base. */}
          <path d="M 182 210 L 200 168 L 218 210 Z" fill={wash} {...stroke} />
          <path d="M 60 216 Q 40 200 52 186 M 340 216 Q 360 200 348 186" {...stroke} />
        </g>
      ) : null}
      {kind === 'layers' ? (
        <g>
          {/* Three stacked clothing layers, stitched. */}
          <path d="M 60 70 Q 200 54 340 68 L 340 108 Q 200 124 60 110 Z" fill="rgba(217,95,30,0.18)" {...stroke} />
          <path d="M 70 130 Q 200 116 330 128 L 330 168 Q 200 182 70 170 Z" fill="rgba(120,140,160,0.2)" {...stroke} />
          <path d="M 80 190 Q 200 178 320 188 L 320 224 Q 200 236 80 226 Z" fill="rgba(214,178,130,0.3)" {...stroke} />
          <path d="M 90 88 Q 200 80 310 88 M 100 148 Q 200 140 300 148 M 110 208 Q 200 200 290 208" stroke={ink} strokeWidth={2} strokeDasharray="6 6" fill="none" />
        </g>
      ) : null}
      {kind === 'fire' ? (
        <g>
          {/* Stone circle, flame, reflector wall. */}
          <ellipse cx={200} cy={208} rx={110} ry={18} {...stroke} />
          <path d="M 170 200 Q 200 120 230 200 Q 200 182 170 200 Z" fill="rgba(217,95,30,0.35)" {...stroke} />
          <path d="M 188 200 Q 200 150 212 200 Q 200 190 188 200 Z" fill="rgba(217,95,30,0.55)" {...stroke} />
          <path d="M 110 190 Q 100 120 130 80 M 290 190 Q 300 120 270 80" {...stroke} />
          <path d="M 96 120 L 128 100 M 304 120 L 272 100" {...stroke} />
        </g>
      ) : null}
    </svg>
  );
};

type DiagramProps = z.infer<typeof diagramSchema>;

export const DiagramShot: React.FC<{ props: DiagramProps; ctx: ShotContext }> = ({ props, ctx }) => {
  const frame = useCurrentFrame();
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const safe = safeArea(theme, ctx.width, ctx.height);
  const titleIn = enter(ctx, frame, 0, 12);

  const mediaSrc = props.src ? safeMedia(ctx, props.src) : null;
  const insetSrc = props.inset ? safeMedia(ctx, props.inset.src) : null;

  let illustration: React.ReactNode;
  if (mediaSrc) {
    illustration = <Img src={mediaSrc} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />;
  } else if (props.src) {
    illustration = (
      <div
        style={{
          width: '100%',
          height: '100%',
          border: `2px dashed ${theme.colors.lineStrong}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: theme.fonts.mono,
          fontSize: scale.caption,
          color: theme.colors.textMuted,
          textAlign: 'center',
          padding: scale.body,
        }}
      >
        diagram “{props.src}” not found — run npm run sync
      </div>
    );
  } else if (props.sketch !== 'none') {
    illustration = <Sketch kind={props.sketch} ink={theme.colors.text} wash={theme.colors.accentSoft} />;
  } else {
    illustration = (
      <div
        style={{
          width: '100%',
          height: '100%',
          border: `2px dashed ${theme.colors.lineStrong}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: theme.fonts.mono,
          fontSize: scale.caption,
          letterSpacing: '0.08em',
          color: theme.colors.textMuted,
          textAlign: 'center',
          padding: scale.body,
        }}
      >
        diagram — add footage/source/&lt;id&gt;.png and set src, or pick a sketch
      </div>
    );
  }

  return (
    <Frame ctx={ctx}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          paddingTop: safe.top,
          paddingLeft: safe.x,
          paddingRight: safe.x,
          // Diagrams assume captions off (the explainer format): no
          // caption-band reservation, so the illustration gets the room.
          // The source note uses the same anchor, so they stay aligned.
          paddingBottom: footerAnchor(theme, ctx.width, ctx.height, false) + scale.caption,
        }}
      >
        {/* Hand-lettered chapter title + wavy marker underline. */}
        <div style={{ opacity: titleIn, transform: `rotate(-1.2deg)`, transformOrigin: 'left top' }}>
          <div
            style={{
              fontFamily: theme.fonts.hand,
              fontWeight: 600,
              fontSize: scale.title * 1.05,
              lineHeight: 1,
              color: theme.colors.text,
            }}
          >
            {props.title}
          </div>
          <svg width={Math.min(safe.width * 0.62, 560)} height={14} viewBox="0 0 560 14" preserveAspectRatio="none" style={{ marginTop: 2 }}>
            <path
              d="M 4 8 Q 70 2 140 8 T 280 8 T 420 8 T 556 8"
              stroke={theme.colors.accent}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {props.subtitle ? (
          <div
            style={{
              marginTop: scale.caption * 0.4,
              fontFamily: theme.fonts.sans,
              fontSize: scale.caption,
              color: theme.colors.textMuted,
              opacity: titleIn,
            }}
          >
            {props.subtitle}
          </div>
        ) : null}

        {/* Illustration + callouts. */}
        <div style={{ position: 'relative', flex: 1, minHeight: 0, marginTop: scale.body * 0.8 }}>
          {illustration}

          {/*
           * Callouts live at the frame edges, with a dashed leader to the
           * target dot — the reference layout. Chips next to their target
           * cover the sketch (the first bone-hut still proved it: both
           * chips sat on the dome). The leader runs under the chip (the
           * chip's opaque background hides its end), so no width
           * measurement is needed. Dots are HTML divs, not SVG: an SVG
           * with preserveAspectRatio="none" stretches them into ellipses.
           */}
          {props.callouts.map((callout, index) => {
            const leftSide = callout.x < 0.5;
            return (
              <div key={index}>
                <div
                  style={{
                    position: 'absolute',
                    left: leftSide ? 0 : `${callout.x * 100}%`,
                    width: leftSide ? `${callout.x * 100}%` : `${(1 - callout.x) * 100}%`,
                    top: `${callout.y * 100}%`,
                    height: 0,
                    borderTop: `2px dashed ${theme.colors.text}`,
                    opacity: 0.55,
                    transform: 'translateY(-50%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: `${callout.x * 100}%`,
                    top: `${callout.y * 100}%`,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: theme.colors.accent,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: leftSide ? 0 : undefined,
                    right: leftSide ? undefined : 0,
                    top: `${callout.y * 100}%`,
                    transform: `translateY(-50%) rotate(${leftSide ? -1 : 1}deg)`,
                    background: theme.colors.surface,
                    border: `1px solid ${theme.colors.lineStrong}`,
                    padding: `${scale.micro * 0.5}px ${scale.micro * 0.9}px`,
                    maxWidth: '26%',
                  }}
                >
                  <div style={{ fontFamily: theme.fonts.hand, fontWeight: 600, fontSize: scale.caption * 1.15, lineHeight: 1.05 }}>
                    {callout.label}
                  </div>
                  {callout.note ? (
                    <div style={{ fontFamily: theme.fonts.sans, fontSize: scale.micro, color: theme.colors.textMuted, marginTop: 2 }}>
                      {callout.note}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}

          {/* Mini inset diagram. */}
          {props.inset && insetSrc ? (
            <div
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: '26%',
                border: `1px solid ${theme.colors.lineStrong}`,
                background: theme.colors.surface,
                padding: scale.micro * 0.6,
              }}
            >
              <Img src={insetSrc} style={{ width: '100%', display: 'block', objectFit: 'contain' }} />
              {props.inset.label ? (
                <div
                  style={{
                    marginTop: scale.micro * 0.4,
                    fontFamily: theme.fonts.mono,
                    fontSize: scale.micro * 0.9,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: theme.colors.textMuted,
                  }}
                >
                  {props.inset.label}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>

      <SourceNote ctx={ctx} source={props.source} captions={false} />
    </Frame>
  );
};
