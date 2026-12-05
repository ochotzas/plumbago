import { useEffect, useRef, useState } from "react"

const prismCenters: [number, number][] = [
  [0, 1.334],
  [-1.154, -0.666],
  [1.154, -0.666],
]

const hexRadius = 0.9
const markWidth = 5.6
const markHeight = 5
const fieldOfView = 30
const idleTurn = 0.00018
const settle = 0.06

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function FallbackMark({ className }: { className: string }) {
  return (
    <svg viewBox="4 4 56 56" strokeWidth={3} strokeLinejoin="round" className={className} aria-hidden="true">
      <polygon points="32,11.1 41.01,16.3 41.01,26.7 32,31.9 22.99,26.7 22.99,16.3" />
      <polygon points="20,31.9 29.01,37.1 29.01,47.5 20,52.7 10.99,47.5 10.99,37.1" />
      <polygon points="44,31.9 53.01,37.1 53.01,47.5 44,52.7 34.99,47.5 34.99,37.1" />
    </svg>
  )
}

export function HeroMark({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<"loading" | "ready" | "flat">("loading")

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    if (reducedMotion()) {
      setMode("flat")
      return
    }
    let cancelled = false
    let cleanup = () => {}

    const start = async () => {
      const [THREE, { RoomEnvironment }] = await Promise.all([import("three"), import("three/addons/environments/RoomEnvironment.js")])
      if (cancelled) return

      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" })
      } catch {
        setMode("flat")
        return
      }
      renderer.setClearColor(0x000000, 0)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1

      const scene = new THREE.Scene()
      const environment = new THREE.PMREMGenerator(renderer)
      const roomEnvironment = new RoomEnvironment()
      const environmentTexture = environment.fromScene(roomEnvironment, 0.04).texture
      scene.environment = environmentTexture
      scene.environmentIntensity = 1.1
      scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f9c, 0.55))
      const key = new THREE.DirectionalLight(0xffffff, 1.9)
      key.position.set(-3, 4, 5)
      scene.add(key)
      const rim = new THREE.DirectionalLight(0xffffff, 0.8)
      rim.position.set(4, -2, -3)
      scene.add(rim)

      const camera = new THREE.PerspectiveCamera(fieldOfView, 1, 0.1, 50)
      const shape = new THREE.Shape()
      for (let corner = 0; corner < 6; corner += 1) {
        const angle = Math.PI / 2 + (corner * Math.PI) / 3
        const x = Math.cos(angle) * hexRadius
        const y = Math.sin(angle) * hexRadius
        if (corner === 0) shape.moveTo(x, y)
        else shape.lineTo(x, y)
      }
      shape.closePath()
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 0.7,
        bevelEnabled: true,
        bevelThickness: 0.13,
        bevelSize: 0.11,
        bevelSegments: 6,
        curveSegments: 1,
      })
      geometry.center()
      const material = new THREE.MeshStandardMaterial({ color: 0x2f333c, roughness: 0.34, metalness: 0.3 })

      const mark = new THREE.Group()
      const prisms = prismCenters.map(([x, y]) => {
        const prism = new THREE.Mesh(geometry, material)
        prism.position.set(x, y, 0)
        mark.add(prism)
        return prism
      })
      scene.add(mark)

      const paintInk = () => {
        material.color.set(getComputedStyle(document.documentElement).getPropertyValue("--pb-ink").trim() || "#2f333c")
        if (material.color.getHSL({ h: 0, s: 0, l: 0 }).l > 0.5) material.color.multiplyScalar(0.78)
      }
      paintInk()
      const themeWatcher = new MutationObserver(paintInk)
      themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "style", "class"] })

      let viewportHeight = window.innerHeight
      const resize = () => {
        const { width, height } = host.getBoundingClientRect()
        if (width === 0 || height === 0) return
        viewportHeight = window.innerHeight
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        const halfFieldOfView = Math.tan((fieldOfView * Math.PI) / 360)
        const distance = Math.max(markHeight / 2 / halfFieldOfView, markWidth / 2 / (halfFieldOfView * camera.aspect))
        camera.position.set(0, 0, distance)
        camera.updateProjectionMatrix()
      }
      resize()
      const resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(host)

      const pointer = { x: 0, y: 0 }
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1
      }
      window.addEventListener("pointermove", onPointerMove, { passive: true })

      let tiltX = 0
      let tiltY = 0
      let explode = 0
      let turn = 0
      let last = performance.now()
      let frame = 0
      let framesDrawn = 0

      const render = (now: number) => {
        frame = requestAnimationFrame(render)
        const elapsed = Math.min(64, now - last)
        last = now
        turn += elapsed * idleTurn
        const progress = Math.min(1, Math.max(0, window.scrollY / (viewportHeight * 0.9)))
        tiltY += (pointer.x * 0.55 - tiltY) * settle
        tiltX += (pointer.y * 0.4 - tiltX) * settle
        explode += (progress - explode) * settle
        mark.rotation.y = -0.38 + Math.sin(turn * 3) * 0.1 + tiltY + explode * 1.1
        mark.rotation.x = 0.12 + Math.cos(turn * 2) * 0.04 + tiltX
        prisms.forEach((prism, index) => {
          const [x, y] = prismCenters[index] ?? [0, 0]
          prism.position.set(x * (1 + explode * 0.45), y * (1 + explode * 0.45), (index - 1) * explode * 1.1)
        })
        renderer.render(scene, camera)
        framesDrawn += 1
        if (framesDrawn === 2) setMode("ready")
      }

      let visible = true
      let running = false
      const sync = () => {
        const shouldRun = visible && !document.hidden
        if (shouldRun === running) return
        running = shouldRun
        if (shouldRun) {
          last = performance.now()
          frame = requestAnimationFrame(render)
        } else cancelAnimationFrame(frame)
      }
      const visibility = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting)
        sync()
      })
      visibility.observe(host)
      document.addEventListener("visibilitychange", sync)
      sync()

      cleanup = () => {
        cancelAnimationFrame(frame)
        visibility.disconnect()
        resizeObserver.disconnect()
        themeWatcher.disconnect()
        document.removeEventListener("visibilitychange", sync)
        window.removeEventListener("pointermove", onPointerMove)
        geometry.dispose()
        material.dispose()
        environmentTexture.dispose()
        roomEnvironment.dispose()
        environment.dispose()
        renderer.dispose()
        renderer.forceContextLoss()
      }
    }

    start().catch(() => setMode("flat"))
    return () => {
      cancelled = true
      cleanup()
    }
  }, [])

  return (
    <div ref={hostRef} aria-hidden="true" className={`relative ${className}`}>
      {mode === "flat" && (
        <FallbackMark className="absolute inset-0 m-auto size-3/5 fill-ink stroke-ink transition-[opacity,filter,translate] duration-spring ease-spring starting:opacity-0 motion-safe:starting:translate-y-1.5 motion-safe:starting:blur-[8px]" />
      )}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 size-full transition-[opacity,filter,translate] duration-spring ease-spring ${mode === "ready" ? "" : "opacity-0 motion-safe:translate-y-1.5 motion-safe:blur-[8px]"}`}
      />
    </div>
  )
}
