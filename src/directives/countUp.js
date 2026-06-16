// Anima números de destaque subindo de zero até o valor final quando entram no viewport
function formatNumber(value, useThousandDot, decimals) {
  let str = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()
  if (useThousandDot) {
    let [int, dec] = str.split('.')
    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    str = dec ? `${int},${dec}` : int
  }
  return str
}

export default {
  mounted(el) {
    const raw = el.textContent.trim()
    const match = raw.match(/^(\D*)([\d.,]+)(.*)$/)
    if (!match) return

    const [, prefix, numStr, suffix] = match
    const cleanNum = numStr.replace(/\./g, '').replace(',', '.')
    const target = parseFloat(cleanNum)
    if (isNaN(target) || numStr.replace(/[.,]/g, '').length < 2) return

    const useThousandDot = numStr.includes('.')
    const decimals = (cleanNum.split('.')[1] || '').length

    el.textContent = `${prefix}0${suffix}`

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate()
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.4 })
    observer.observe(el)

    function animate() {
      const duration = 1600
      const start = performance.now()
      function step(now) {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = target * eased
        el.textContent = `${prefix}${formatNumber(current, useThousandDot, decimals)}${suffix}`
        if (progress < 1) requestAnimationFrame(step)
        else el.textContent = `${prefix}${numStr}${suffix}`
      }
      requestAnimationFrame(step)
    }
  }
}
