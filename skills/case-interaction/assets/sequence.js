// Progressive enhancement for trusted, static case-study figures.
;(() => {
  for (const root of document.querySelectorAll('[data-pj-sequence]')) {
    if (root.hasAttribute('data-pj-ready')) continue
    const controls = root.querySelector(':scope > [data-pj-controls]')
    const frames = [...root.querySelectorAll(':scope > [data-pj-frame]')]
    if (!controls || frames.length < 2 || controls.childElementCount) continue
    const labels = frames.map(el => el.dataset.pjFrame.trim())
    const all = root.dataset.pjAll?.trim()
    if (all) labels.push(all)
    if (labels.includes('') || new Set(labels).size !== labels.length) continue
    let active = -1
    let motion = []
    const buttons = labels.map((label, index) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = label
      button.addEventListener('click', () => select(index))
      return button
    })
    function select(index) {
      if (active === index) return
      const both = index === frames.length
      motion.forEach(animation => animation.cancel())
      motion = []
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)))
      frames.forEach((frame, i) => {
        frame.hidden = !both && index !== i
        if (active >= 0 && !frame.hidden && frame.animate &&
            matchMedia('(prefers-reduced-motion: no-preference)').matches) {
          motion.push(frame.animate([{opacity: .72}, {opacity: 1}], {duration: 160, easing: 'ease-out'}))
        }
      })
      active = index
    }
    controls.append(...buttons)
    select(all ? frames.length : 0)
    controls.hidden = false
    root.setAttribute('data-pj-ready', '')
  }
})()
