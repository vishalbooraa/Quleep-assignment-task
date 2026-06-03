import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) return;

    // Prevent duplicate canvases
    mount.innerHTML = "";

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );

    camera.position.z = 3;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setSize(
      mount.clientWidth,
      mount.clientHeight
    );

    renderer.setPixelRatio(window.devicePixelRatio);

    // Transparent background
    renderer.setClearColor(0x000000, 0);

    mount.appendChild(renderer.domElement);

    // Cube
    const geometry = new THREE.BoxGeometry();

    const material =
      new THREE.MeshStandardMaterial({
        color: "#0B6623",
      });

    const cube = new THREE.Mesh(
      geometry,
      material
    );

    scene.add(cube);

    // Lights
    const ambientLight =
      new THREE.AmbientLight(
        0xffffff,
        2
      );

    scene.add(ambientLight);

    const pointLight =
      new THREE.PointLight(
        0xffffff,
        5
      );

    pointLight.position.set(
      5,
      5,
      5
    );

    scene.add(pointLight);

    // Orbit Controls
    const controls =
      new OrbitControls(
        camera,
        renderer.domElement
      );

    controls.enableDamping = true;

    // Animation
    let animationId;

    const animate = () => {
      animationId =
        requestAnimationFrame(animate);

      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

      controls.update();

      renderer.render(
        scene,
        camera
      );
    };

    animate();

    // Responsive
    const handleResize = () => {
      camera.aspect =
        mount.clientWidth /
        mount.clientHeight;

      camera.updateProjectionMatrix();

      renderer.setSize(
        mount.clientWidth,
        mount.clientHeight
      );
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    // Cleanup
    return () => {
      cancelAnimationFrame(
        animationId
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (
        mount &&
        renderer.domElement.parentNode
      ) {
        mount.removeChild(
          renderer.domElement
        );
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: "100%",
        height: "400px",
        borderRadius: "10px",
        overflow: "hidden",
        marginTop: "20px",
      }}
    />
  );
}

export default ThreeScene;