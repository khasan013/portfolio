import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

function ParticlesBackground() {

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: {
          color: "transparent"
        },
        particles: {
          number: {
            value: 60
          },
          color: {
            value: "#ffffff"
          },
          links: {
            enable: true,
            color: "#ffffff"
          },
          move: {
            enable: true,
            speed: 1
          }
        }
      }}
    />
  );
}

export default ParticlesBackground;