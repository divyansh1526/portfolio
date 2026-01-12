import { Canvas, useFrame } from "@react-three/fiber";
import HeroText from "../components/HeroText";
import Background from "../components/Background";
import { Astro } from "../components/Astro";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 767.5 });
  return (
    <section id="home" className="flex items-start justify-center min-h-screen overflow-hidden md:items-start md:justify-start c-space ">
      <HeroText />
      <div className="absolute inset-0 -z-10">
        <Background
          density={2}
          glowIntensity={0.7}
          saturation={1}
          hueShift={140}
          twinkleIntensity={0.6}
          rotationSpeed={0.1}
          starSpeed={0.2}
        />
        <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/4 bg-gradient-to-t from-[rgb(3,4,18)]"></div>

      </div>

      <figure
        className="absolute inset-0"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Canvas camera={{ position: [0, 1, 3] }}>
          <Float>
            <Astro
              scale={isMobile && 0.23}
              position={isMobile && [0, -1.5, 0]}
            />
          </Float>
          <Rig />
        </Canvas>
      </figure>
    </section>
  );
};

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
}

export default Hero;
