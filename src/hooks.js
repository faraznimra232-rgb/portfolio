import { useEffect } from 'react'

// Reveal-on-scroll, 3D card tilt and hero-stage parallax.
export function useEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cleanups = []

    // reveal on scroll
    const items = document.querySelectorAll('.reveal')
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in')
              io.unobserve(e.target)
            }
          })
        },
        { threshold: 0.12 }
      )
      items.forEach((el) => io.observe(el))
      cleanups.push(() => io.disconnect())
    } else {
      items.forEach((el) => el.classList.add('in'))
    }

    // 3D tilt on cards
    if (fine && !reduce) {
      document.querySelectorAll('.tilt').forEach((el) => {
        const move = (e) => {
          const r = el.getBoundingClientRect()
          const x = (e.clientX - r.left) / r.width - 0.5
          const y = (e.clientY - r.top) / r.height - 0.5
          el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`
        }
        const leave = () => { el.style.transform = '' }
        el.addEventListener('mousemove', move)
        el.addEventListener('mouseleave', leave)
        cleanups.push(() => {
          el.removeEventListener('mousemove', move)
          el.removeEventListener('mouseleave', leave)
        })
      })
    }

    // hero stage parallax
    const stage = document.querySelector('.stage')
    const cube = document.querySelector('.cube-wrap')
    if (stage && cube && fine && !reduce) {
      const move = (e) => {
        const r = stage.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        cube.style.transform = `rotateX(${(-y * 26).toFixed(1)}deg) rotateY(${(x * 34).toFixed(1)}deg)`
      }
      const leave = () => { cube.style.transform = '' }
      stage.addEventListener('mousemove', move)
      stage.addEventListener('mouseleave', leave)
      cleanups.push(() => {
        stage.removeEventListener('mousemove', move)
        stage.removeEventListener('mouseleave', leave)
      })
    }

    return () => cleanups.forEach((fn) => fn())
  }, [])
}
