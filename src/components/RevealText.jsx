import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

const BAR_GRADIENT = `linear-gradient(to right,
  #000 0%,
  #000 30%,
  #3b0a6b 32%,
  #9333ea 85%,
  #d6336c 91%,
  #ff6a00 95%,
  #ffc233 100%)`

/**
 * Black bar sweeps left -> right over every line of text,
 * and the line is revealed in sync as the bar passes.
 */
export const RevealText = ({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  stagger = 0.12,
  duration = 2,

  barColor = BAR_GRADIENT,
  ...rest
}) => {
  const ref = useRef(null)

  useEffect(() => {
    let cancelled = false
    let ctx
    let split

    // wait for the font, otherwise the lines are measured with the fallback font
    document.fonts.ready.then(() => {
      if (cancelled || !ref.current) return

      ctx = gsap.context(() => {
        split = SplitText.create(ref.current, {
          type: 'lines',
          linesClass: 'reveal-line',
        })

        const tl = gsap.timeline({ delay })

        split.lines.forEach((line, i) => {
          // wrap the line's content so only the text can be hidden, not the bar
          const inner = document.createElement('span')
          inner.style.display = 'inline-block'
          while (line.firstChild) inner.appendChild(line.firstChild)
          line.appendChild(inner)

          const bar = document.createElement('span')
          Object.assign(bar.style, {
            position: 'absolute',
            inset: '0',
            background: barColor,
            pointerEvents: 'none',
          })
          line.appendChild(bar)

          Object.assign(line.style, {
            position: 'relative',
            overflow: 'hidden',
            width: 'fit-content', // bar is only as wide as the text
          })

          gsap.set(inner, { opacity: 0 })
          gsap.set(bar, { xPercent: -101 })

          const start = i * stagger
          const half = duration / 2

          tl.to(bar, { xPercent: 0, duration: half, ease: 'power3.in' }, start)
            .set(inner, { opacity: 1 }, start + half)      // text appears under the bar
            .to(bar, { xPercent: 101, duration: half, ease: 'power3.out' }, start + half)
        })

        ref.current.style.visibility = 'visible'
      })
    })

    return () => {
      cancelled = true
      ctx?.revert()
      split?.revert()
    }
  }, [delay, stagger, duration, barColor])

  return (
    // hidden until split is ready, so you never see a flash of plain text
    <Tag ref={ref} className={className} style={{ visibility: 'hidden' }} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * Same sweep for a single block (photo, card, etc).
 * Put it inside a `relative overflow-hidden` frame.
 */
export const RevealBlock = ({
  children,
  className = '',
  delay = 0,
  duration = 1.1,
  barColor = BAR_GRADIENT,
}) => {
  const wrapRef = useRef(null)
  const barRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const half = duration / 2
      gsap.set(contentRef.current, { opacity: 0 })
      gsap.timeline({ delay })
        .fromTo(barRef.current, { xPercent: -101 }, { xPercent: 0, duration: half, ease: 'power3.in' })
        .set(contentRef.current, { opacity: 1 })
        .to(barRef.current, { xPercent: 101, duration: half, ease: 'power3.out' })
    }, wrapRef)

    return () => ctx.revert()
  }, [delay, duration])

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      <div ref={contentRef} className="h-full w-full">{children}</div>
      <span
        ref={barRef}
        className="pointer-events-none absolute inset-0"
        style={{ background: barColor }}
      />
    </div>
  )
}