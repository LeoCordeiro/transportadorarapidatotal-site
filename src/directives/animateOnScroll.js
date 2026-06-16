// Adiciona fade-in com slide para cima quando o elemento entra no viewport
export default {
  mounted(el) {
    el.classList.add('fade-up')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
    observer.observe(el)
  }
}
