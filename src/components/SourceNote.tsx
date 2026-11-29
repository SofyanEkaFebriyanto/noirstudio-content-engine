/**
 * SourceNote — the evidence footnote. Explainer claims carry their source
 * ("Sumber: …") as a small mono line at the foot of the scene, the way
 * MitosGenZ names its evidence in the narration. Rendered at the footer
 * anchor so it never collides with the caption band.
 */
import React from 'react';
import { footerAnchor, safeArea, typeScaleFor, type ShotContext } from '../engine/theme';

export const SourceNote: React.FC<{ ctx: ShotContext; source: string; captions?: boolean }> = ({
  ctx,
  source,
  captions = true,
}) => {
  if (!source) return null;
  const { theme } = ctx;
  const scale = typeScaleFor(theme, ctx.width, ctx.height);
  const safe = safeArea(theme, ctx.width, ctx.height);
  return (
    <div
      style={{
        position: 'absolute',
        left: safe.x,
        right: safe.x,
        // `captions=false` drops the caption-band reservation: the note sits
        // at the safe bottom. Only for shots that assume captions off
        // (diagrams); anywhere else the note must clear the caption band.
        bottom: footerAnchor(theme, ctx.width, ctx.height, captions),
        borderTop: `1px solid ${theme.colors.line}`,
        paddingTop: scale.micro * 0.5,
        fontFamily: theme.fonts.mono,
        fontSize: scale.micro * 0.92,
        letterSpacing: '0.04em',
        color: theme.colors.textMuted,
      }}
    >
      Sumber: {source}
    </div>
  );
};
