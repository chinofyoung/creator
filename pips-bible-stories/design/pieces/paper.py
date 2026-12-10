#!/usr/bin/env python3
"""Shared paper look for the pre-rendered pieces.

FILTERS is the locked paper-filter block, copied verbatim from what
D/generators/a-people-gen.py injects into its <defs> (it slices it out of the
approved frame D/style-frames/a-paper-diorama.html). Do not edit it.

Pieces are drawn with the same `filter="url(#piece)"` groups as the generators.
export.py renders every piece twice from the same SVG and viewBox:
  * paper pass:  url(#piece) -> url(#piecePaper)   wobble + grain, no shadow
  * shadow pass: url(#piece) -> url(#pieceShadow)  the blurred, tinted silhouette
                                                   (no offset)
Both filters below are the #piece recipe split in two, primitive for primitive.
The #piece shadow offset (dx=-2, dy=4 user units) is stored in pieces.json and
applied by <Piece> in screen space, so the shadow falls the same way whatever
the piece's rotation (Noah-sheet rule: "shadow always falls down-left").
"""

PIECE_SHADOW_DX = -2.0   # user units, from #piece <feOffset dx="-2" dy="4">
PIECE_SHADOW_DY = 4.0
PIECE_SHADOW_BLUR = 3.5  # #piece <feGaussianBlur stdDeviation="3.5">

FILTERS = """<!-- ========== PAPER FILTERS ==========
       Each: hand-cut wobble (displacement) -> fibre grain (multiply) -> top-edge light rim -> soft drop shadow -->
  <filter id="paperSky" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="11" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.22" intercept="0.86"/>
      <feFuncG type="linear" slope="0.22" intercept="0.86"/>
      <feFuncB type="linear" slope="0.22" intercept="0.86"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="SourceGraphic" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="SourceGraphic" operator="in"/>
  </filter>

  <filter id="paperFar" x="-5%" y="-30%" width="110%" height="160%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="2" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.85 0.3" numOctaves="3" seed="9" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.24" intercept="0.85"/>
      <feFuncG type="linear" slope="0.24" intercept="0.85"/>
      <feFuncB type="linear" slope="0.24" intercept="0.85"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feOffset in="cut" dy="2" result="cutD"/>
    <feComposite in="cut" in2="cutD" operator="out" result="rim"/>
    <feFlood flood-color="#FFF4DC" flood-opacity="0.28"/>
    <feComposite in2="rim" operator="in" result="rimC"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/>
    <feOffset in="b" dx="-3" dy="-5" result="bo"/>
    <feFlood flood-color="#6A3446" flood-opacity="0.34"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/><feMergeNode in="rimC"/></feMerge>
  </filter>

  <filter id="paperMid" x="-5%" y="-30%" width="110%" height="160%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="5" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="8" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.8 0.3" numOctaves="3" seed="13" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.26" intercept="0.84"/>
      <feFuncG type="linear" slope="0.26" intercept="0.84"/>
      <feFuncB type="linear" slope="0.26" intercept="0.84"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feOffset in="cut" dy="2" result="cutD"/>
    <feComposite in="cut" in2="cutD" operator="out" result="rim"/>
    <feFlood flood-color="#FFF6D8" flood-opacity="0.3"/>
    <feComposite in2="rim" operator="in" result="rimC"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="12" result="b"/>
    <feOffset in="b" dx="-4" dy="-7" result="bo"/>
    <feFlood flood-color="#2E3B22" flood-opacity="0.48"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/><feMergeNode in="rimC"/></feMerge>
  </filter>

  <filter id="paperNear" x="-5%" y="-30%" width="110%" height="160%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="8" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.75 0.28" numOctaves="3" seed="21" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.28" intercept="0.83"/>
      <feFuncG type="linear" slope="0.28" intercept="0.83"/>
      <feFuncB type="linear" slope="0.28" intercept="0.83"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feOffset in="cut" dy="2" result="cutD"/>
    <feComposite in="cut" in2="cutD" operator="out" result="rim"/>
    <feFlood flood-color="#FFF6D0" flood-opacity="0.3"/>
    <feComposite in2="rim" operator="in" result="rimC"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="15" result="b"/>
    <feOffset in="b" dx="-5" dy="-9" result="bo"/>
    <feFlood flood-color="#1A2A14" flood-opacity="0.52"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/><feMergeNode in="rimC"/></feMerge>
  </filter>

  <!-- small cut pieces (animals, leaves, fruit, clouds) -->
  <filter id="piece" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="17" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.24" intercept="0.85"/>
      <feFuncG type="linear" slope="0.24" intercept="0.85"/>
      <feFuncB type="linear" slope="0.24" intercept="0.85"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b"/>
    <feOffset in="b" dx="-2" dy="4" result="bo"/>
    <feFlood flood-color="#3A2418" flood-opacity="0.38"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/></feMerge>
  </filter>

  <filter id="pieceSoft" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="6" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="19" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.2" intercept="0.87"/>
      <feFuncG type="linear" slope="0.2" intercept="0.87"/>
      <feFuncB type="linear" slope="0.2" intercept="0.87"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="b"/>
    <feOffset in="b" dx="-4" dy="8" result="bo"/>
    <feFlood flood-color="#8A4E62" flood-opacity="0.28"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/></feMerge>
  </filter>

  <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>

  """

# #piece split into its paper branch and its shadow branch (values identical to #piece).
SPLIT_FILTERS = """
  <filter id="piecePaper" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="17" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.24" intercept="0.85"/>
      <feFuncG type="linear" slope="0.24" intercept="0.85"/>
      <feFuncB type="linear" slope="0.24" intercept="0.85"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
  </filter>
  <filter id="pieceShadow" filterUnits="userSpaceOnUse" x="-100000" y="-100000" width="200000" height="200000" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b"/>
    <feFlood flood-color="#3A2418" flood-opacity="0.38"/>
    <feComposite in2="b" operator="in" result="sh"/>
  </filter>
  <!-- world kit (Task 5): #pieceL is an upper layer inside a multi-layer piece. It is #piece
       verbatim (wobble + grain + its own small shadow cast on the layers below it) in the
       full and paper passes, and draws nothing in the shadow pass (the piece's outer
       silhouette comes from its url(#piece) base layers). -->
  <filter id="pieceL" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="cut"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="17" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="g"/>
    <feComponentTransfer in="g" result="g2">
      <feFuncR type="linear" slope="0.24" intercept="0.85"/>
      <feFuncG type="linear" slope="0.24" intercept="0.85"/>
      <feFuncB type="linear" slope="0.24" intercept="0.85"/>
      <feFuncA type="linear" slope="0" intercept="1"/>
    </feComponentTransfer>
    <feBlend in="cut" in2="g2" mode="multiply" result="tex"/>
    <feComposite in="tex" in2="cut" operator="in" result="paper"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b"/>
    <feOffset in="b" dx="-2" dy="4" result="bo"/>
    <feFlood flood-color="#3A2418" flood-opacity="0.38"/>
    <feComposite in2="bo" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="paper"/></feMerge>
  </filter>
  <!-- #pieceFlat: unfiltered detail (bead eyes, blush, smile lines) on a multi-layer piece:
       identity in the paper pass, not drawn in the shadow pass. -->
  <filter id="pieceFlat" x="-20%" y="-20%" width="140%" height="140%"><feOffset dx="0" dy="0"/></filter>
  <filter id="pieceNone"><feFlood flood-opacity="0"/></filter>
"""

PASS_FILTER = {"paper": "piecePaper", "shadow": "pieceShadow", "full": "piece"}


def paper_svg(body: str, w: int, h: int, viewbox=None, pass_="full") -> str:
    """Wrap a piece body in a standalone SVG document with the paper filters.

    w, h     output size in pixels.
    viewbox  (x, y, width, height) in user units; defaults to 0 0 w h.
    pass_    "full"   -> body as authored (url(#piece): paper + baked shadow)
             "paper"  -> url(#piece) swapped for url(#piecePaper)
             "shadow" -> url(#piece) swapped for url(#pieceShadow)
                         (and url(#pieceL) upper layers, url(#pieceFlat) details -> url(#pieceNone): not drawn)
    """
    if pass_ not in PASS_FILTER:
        raise ValueError(pass_)
    if pass_ != "full":
        body = body.replace('url(#piece)', f'url(#{PASS_FILTER[pass_]})')
    if pass_ == "shadow":
        body = body.replace('url(#pieceL)', 'url(#pieceNone)').replace('url(#pieceFlat)', 'url(#pieceNone)')
    vb = viewbox or (0, 0, w, h)
    vbs = " ".join(f"{v:g}" for v in vb)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vbs}">'
            f'<defs>{FILTERS}{SPLIT_FILTERS}</defs>{body}</svg>')


def paper_html(svg: str) -> str:
    """Transparent page holding one piece SVG (for the headless-Chrome screenshot)."""
    return ('<!DOCTYPE html><html><head><meta charset="utf-8"><style>'
            'html,body{margin:0;padding:0;background:transparent;overflow:hidden}svg{display:block}'
            f'</style></head><body>{svg}</body></html>')
