"use client"

import * as THREE from "three"
import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"

const vertexShader = `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`

const fragmentShader = `
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uvOffset;
    uniform vec3 glowColor;
    uniform float hoverState;
    uniform float baseOpacity;
    uniform float isLightMode;

    void main() {
        // Subtle texture zoom on hover
        vec2 center = vec2(0.5, 0.5);
        vec2 zoomedUv = (vUv - center) * (1.0 - 0.05 * hoverState) + center;
        
        vec2 mappedUv = zoomedUv;
        mappedUv.x = mappedUv.x * 0.3333 + uvOffset;

        vec4 texColor = texture2D(tDiffuse, mappedUv);
        
        // GLOBAL RECTANGULAR FADE
        vec2 globalUv = vec2(vUv.x * 0.3333 + uvOffset, vUv.y);
        
        // Slightly soften the horizontal edges (4% in light mode, 8% in dark mode) so it's not a sharp cut
        float fadeAmountX = mix(0.08, 0.04, isLightMode);
        float maskX = smoothstep(0.0, fadeAmountX, globalUv.x) * smoothstep(1.0, 1.0 - fadeAmountX, globalUv.x);
        
        // Bottom fade is 0.35 in light mode. Top fade is 50% of that (0.175)
        float fadeBottom = mix(0.15, 0.35, isLightMode); 
        float fadeTop = mix(0.15, 0.175, isLightMode);
        
        // Base smoothstep for top
        float topFadeBase = smoothstep(1.0, 1.0 - fadeTop, globalUv.y);
        
        // 25% less intensity for light mode top fade: it only drops to 0.25 (25% opacity) instead of 0.0 (full transparent)
        float topFadeFinal = mix(topFadeBase, mix(topFadeBase, 1.0, 0.25), isLightMode);
        
        float maskY = smoothstep(0.0, fadeBottom, globalUv.y) * topFadeFinal;
        
        float alphaMask = maskX * maskY;
        
        // Border Highlight (Glows the edges of the individually hovered panel)
        float borderDistX = abs(vUv.x - 0.5);
        float borderDistY = abs(vUv.y - 0.5);
        float borderGlow = smoothstep(0.48, 0.5, borderDistX) + smoothstep(0.48, 0.5, borderDistY);
        borderGlow = clamp(borderGlow, 0.0, 1.0);

        float alpha = texColor.a * alphaMask * baseOpacity;
        vec3 baseColor = texColor.rgb;

        vec3 highlightColor = glowColor * hoverState;
        
        // Additive highlight + glowing border effect
        vec3 finalColor = baseColor + (highlightColor * 0.4 * baseColor) + (borderGlow * highlightColor * 0.5);
        
        gl_FragColor = vec4(finalColor, alpha);
    }
`

export function Hero() {
    const mountRef = useRef<HTMLDivElement>(null)
    const { theme } = useTheme()
    const themeRef = useRef(theme)
    const [activeVertical, setActiveVertical] = useState<string | null>(null)

    useEffect(() => {
        themeRef.current = theme
    }, [theme])

    useEffect(() => {
        if (!mountRef.current) return
        const currentMount = mountRef.current

        const scene = new THREE.Scene()
        
        // Shift up slightly, but not too much to avoid clipping the ears
        scene.position.y = 0.3

        const camera = new THREE.PerspectiveCamera(50, currentMount.clientWidth / currentMount.clientHeight, 0.1, 100)
        camera.position.z = 6.0 

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        currentMount.appendChild(renderer.domElement)

        const textureLoader = new THREE.TextureLoader()
        const textureURL = '/panda3v4.png'

        const createMaterial = (offsetX: number) => {
            const tex = textureLoader.load(textureURL)
            tex.colorSpace = THREE.SRGBColorSpace
            tex.wrapS = THREE.ClampToEdgeWrapping
            tex.wrapT = THREE.ClampToEdgeWrapping

            return new THREE.ShaderMaterial({
                vertexShader,
                fragmentShader,
                uniforms: {
                    tDiffuse: { value: tex },
                    uvOffset: { value: offsetX },
                    glowColor: { value: new THREE.Color(0x00ffff) },
                    hoverState: { value: 0.0 },
                    baseOpacity: { value: 1.0 },
                    isLightMode: { value: 0.0 }
                },
                transparent: true,
                depthWrite: false, 
            })
        }

        const matLeft = createMaterial(0.0)
        const matCenter = createMaterial(0.333)
        const matRight = createMaterial(0.666)

        // Perfect geometric proportions for the new tall 3-panel image without stretching
        const planeWidth = 1.4
        const planeHeight = 4.6
        const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight)

        const panelLeft = new THREE.Mesh(geometry, matLeft)
        panelLeft.position.x = -planeWidth
        panelLeft.userData = { vertical: 'ENGINEER' }

        const panelCenter = new THREE.Mesh(geometry, matCenter)
        panelCenter.position.x = 0
        panelCenter.userData = { vertical: 'ANALYST' }

        const panelRight = new THREE.Mesh(geometry, matRight)
        panelRight.position.x = planeWidth
        panelRight.userData = { vertical: 'PRODUCT' }

        scene.add(panelLeft, panelCenter, panelRight)
        const panels = [panelLeft, panelCenter, panelRight]

        const raycaster = new THREE.Raycaster()
        const mouse = new THREE.Vector2(-1000, -1000)

        const onMouseMove = (event: MouseEvent) => {
            const rect = currentMount.getBoundingClientRect()
            if (!rect) return
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
        }

        const onMouseLeave = () => {
            mouse.set(-1000, -1000)
        }

        window.addEventListener('mousemove', onMouseMove)
        currentMount.addEventListener('mouseleave', onMouseLeave)

        const onResize = () => {
            if (!currentMount) return
            const newWidth = currentMount.clientWidth
            const newHeight = currentMount.clientHeight
            camera.aspect = newWidth / newHeight
            camera.updateProjectionMatrix()
            renderer.setSize(newWidth, newHeight)
            
            // Dynamically calculate the visible world bounds at the camera's Z depth
            const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
            const visibleWidth = visibleHeight * camera.aspect
            
            // Calculate scale to cover a much wider horizontal space
            const totalPlaneWidth = planeWidth * 3
            const targetWidthPct = newWidth < 768 ? 1.0 : 0.95
            let targetScale = (targetWidthPct * visibleWidth) / totalPlaneWidth
            
            // Loosen the height restriction to allow the image to expand horizontally
            const maxScaleByHeight = (1.6 * visibleHeight) / planeHeight
            targetScale = Math.min(targetScale, maxScaleByHeight)
            
            // Apply a strict 30% zoom out of the pandas vertically as requested
            const baseScale = targetScale * 0.70
            
            // Stretch the horizontal width to fill the screen without changing the height zoom
            scene.scale.set(baseScale * 1.4, baseScale, baseScale)
            
            // Ensure planes stay flawlessly adjacent regardless of scale
            panelLeft.position.x = -planeWidth
            panelRight.position.x = planeWidth
            panelLeft.scale.setScalar(1.0)
            panelCenter.scale.setScalar(1.0)
            panelRight.scale.setScalar(1.0)
        }
        window.addEventListener('resize', onResize)
        onResize()

        let animationFrameId: number

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate)

            raycaster.setFromCamera(mouse, camera)
            const intersects = raycaster.intersectObjects(panels)
            const currentlyHovered = intersects.length > 0 ? intersects[0].object : null

            let hoveredName = null

            panels.forEach((panel) => {
                const material = panel.material as THREE.ShaderMaterial
                
                const isLight = themeRef.current === 'light'
                // Dynamic glow colors based on active theme
                const glowColorHex = isLight ? 0x0055ff : 0x00ffff
                material.uniforms.glowColor.value.setHex(glowColorHex)
                material.uniforms.isLightMode.value = isLight ? 1.0 : 0.0

                if (currentlyHovered) {
                    if (panel === currentlyHovered) {
                        hoveredName = panel.userData.vertical
                        material.uniforms.baseOpacity.value = THREE.MathUtils.lerp(material.uniforms.baseOpacity.value, 1.0, 0.1)
                        material.uniforms.hoverState.value = THREE.MathUtils.lerp(material.uniforms.hoverState.value, 1.0, 0.1)
                    } else {
                        // Dim non-hovered
                        material.uniforms.baseOpacity.value = THREE.MathUtils.lerp(material.uniforms.baseOpacity.value, 0.5, 0.1)
                        material.uniforms.hoverState.value = THREE.MathUtils.lerp(material.uniforms.hoverState.value, 0.0, 0.1)
                    }
                } else {
                    material.uniforms.baseOpacity.value = THREE.MathUtils.lerp(material.uniforms.baseOpacity.value, 1.0, 0.1)
                    material.uniforms.hoverState.value = THREE.MathUtils.lerp(material.uniforms.hoverState.value, 0.0, 0.1)
                }
            })

            setActiveVertical(hoveredName)
            renderer.render(scene, camera)
        }

        animate()

        return () => {
            window.removeEventListener('mousemove', onMouseMove)
            currentMount.removeEventListener('mouseleave', onMouseLeave)
            window.removeEventListener('resize', onResize)
            cancelAnimationFrame(animationFrameId)

            panels.forEach(p => {
                p.geometry.dispose();
                (p.material as THREE.ShaderMaterial).uniforms.tDiffuse.value.dispose();
                (p.material as THREE.Material).dispose();
            })
            renderer.dispose()

            if (currentMount.contains(renderer.domElement)) {
                currentMount.removeChild(renderer.domElement)
            }
        }
    }, [])

    return (
        <section className="relative w-full h-[100vh] min-h-[700px] overflow-hidden flex flex-col items-center justify-center bg-transparent -mt-24 pt-24">
            
            {/* Immersive 3D Canvas Background */}
            <div ref={mountRef} className="absolute inset-0 z-10 cursor-crosshair" />

            {/* Foreground Integrated Typography natively tracking the Dark/Day theme */}
            <div className="z-20 flex flex-col items-center pointer-events-none text-center transform translate-y-32 md:translate-y-40 w-full">
                
                {/* Domain / Vertical Names Row - Sits on the lower image */}
                <div className="mb-4 md:mb-6 h-12 flex items-center justify-center w-full max-w-5xl mx-auto px-4">
                    {['ENGINEER', 'ANALYST', 'PRODUCT'].map((domain) => {
                        const isHovered = activeVertical === domain;
                        const isDimmed = activeVertical && !isHovered;
                        
                        return (
                            <div key={domain} className="flex-1 flex justify-center">
                                <p 
                                    className={`text-xs md:text-2xl uppercase whitespace-nowrap transition-all duration-500 ${
                                        isHovered 
                                        ? 'font-semibold tracking-[0.32em] md:tracking-[0.4em] text-primary drop-shadow-[0_0_30px_rgba(var(--primary-rgb),1)] scale-125 md:scale-150' 
                                        : `font-light tracking-[0.3em] md:tracking-[0.4em] scale-100 ${isDimmed ? 'text-muted-foreground/30' : 'text-muted-foreground/70'}`
                                    }`}
                                >
                                    {domain}
                                </p>
                            </div>
                        )
                    })}
                </div>

                <h1 className="font-outfit font-black tracking-[0.02em] uppercase text-[5.5vw] md:text-[3.5rem] lg:text-[4.5rem] leading-none text-foreground/90 drop-shadow-[0_0_40px_rgba(var(--primary-rgb),0.2)]">
                    HANVITH SAI ALLA
                </h1>
            </div>
            
        </section>
    )
}
