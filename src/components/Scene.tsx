import { GradientTexture } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { Bloom, EffectComposer } from "@react-three/postprocessing"
import { useEffect, useRef } from "react"

export const Scene = () => {
	const sphereRef = useRef(null)
	const scroll = useRef(0)

	useEffect(() => {
		const handleScroll = () => {
			const maxScroll = document.body.scrollHeight - window.innerHeight
			scroll.current = window.scrollY / maxScroll // normalizado (0 → 1)
		}

		handleScroll()

		window.addEventListener("scroll", handleScroll)
		return () => window.removeEventListener("scroll", handleScroll)
	}, [])

	useFrame(() => {
		if (!sphereRef.current) return

		sphereRef.current.rotation.y += 0.005

		const progress = scroll.current

		const sections = 4
		const sectionProgress = progress * sections

		const currentSection = Math.floor(sectionProgress)

		const localT = sectionProgress - currentSection

		// width > 1
		const left = -2.5
		const right = 2.5

		const startX = currentSection % 2 === 0 ? right : left
		const endX = currentSection % 2 === 0 ? left : right

		const pauseStart = 0.2
		const pauseEnd = 0.8

		let t = (localT - pauseStart) / (pauseEnd - pauseStart)
		t = Math.max(0, Math.min(1, t))

		const smoothT = t * t * (3 - 2 * t)

		let targetX = startX + (endX - startX) * smoothT

		// transición suave al centro al inicio
		const centerThreshold = 0.25

		if (progress < centerThreshold) {
			const centerT = progress / centerThreshold // 0 → 1
			const eased = centerT * centerT * (3 - 2 * centerT)

			targetX = targetX * eased // mezcla hacia 0 suavemente
		}

		const isInPause = localT < pauseStart || localT > pauseEnd

		if (isInPause) {
			sphereRef.current.position.y += Math.sin(performance.now() * 0.002) * 0.002
		}

		// Para que se centre al final (abajo en la ultima seccion)
		if (progress > 0.95 && isInPause) {
			const start = 0.96
			const end = 1.0

			let endT = (progress - start) / (end - start)
			endT = Math.max(0, Math.min(1, endT))

			const eased = 1 - Math.pow(1 - endT, 3)

			targetX = targetX * (1 - eased)
		}

		let targetY = 0

		const finalStart = 0.95
		const finalEnd = 1.0

		if (progress > finalStart && isInPause) {
			let endT = (progress - finalStart) / (finalEnd - finalStart)
			endT = Math.max(0, Math.min(1, endT))

			const eased = endT * endT * (3 - 2 * endT)

			targetY = -2.5 * eased
		}

		const lerpFactor = scroll.current ? 0.08 : 1

		// suavizado
		sphereRef.current.position.y += (targetY - sphereRef.current.position.y) * lerpFactor

		// aplicar suavidad
		sphereRef.current.position.x += (targetX - sphereRef.current.position.x) * lerpFactor
	})

	return (
		<>
			<color attach="background" args={['#000000']} />
			<ambientLight intensity={1} />

			<mesh ref={sphereRef} rotation={[0, 0, 0.5]}>
				<sphereGeometry args={[2, 64, 64]} />
				<meshStandardMaterial>
					<GradientTexture
						stops={[0, 0.5, 0.9, 1]}
						colors={["#ffffff", "#ff0000", "#000000", "#ff0000", "#000000"]}
					/>
				</meshStandardMaterial>
			</mesh>

			<EffectComposer>
				<Bloom intensity={2} luminanceThreshold={0} />
			</EffectComposer>
		</>
	)
}