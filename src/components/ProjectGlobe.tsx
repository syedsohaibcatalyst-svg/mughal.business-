import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Component, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { AdditiveBlending, BufferGeometry, LineBasicMaterial, LineSegments, MathUtils, MeshStandardMaterial, SRGBColorSpace, TextureLoader, Vector3 } from 'three';
// Simplified 1:110m country polygons from Natural Earth, public domain.
// https://www.naturalearthdata.com/about/terms-of-use/
import outlines from './country-outlines.json';

const point = (lng: number, lat: number, radius = 1) => {
  const a = MathUtils.degToRad(lng), b = MathUtils.degToRad(lat);
  return new Vector3(Math.cos(b) * Math.sin(a) * radius, Math.sin(b) * radius, Math.cos(b) * Math.cos(a) * radius);
};

const cities = [point(73.0479, 33.6844, 1.02), point(28.9784, 41.0082, 1.02)];
const targets = [point(50, 34, 3.25), point(70, 34, 3.25), point(33, 40, 3.25)];
const north = new Vector3(0, 1, 0);
const atmosphereVertex = /* glsl */ `
  varying vec3 normalInView;
  varying vec3 viewVector;
  void main() {
    vec4 positionInView = modelViewMatrix * vec4(position, 1.0);
    normalInView = normalize(normalMatrix * normal);
    viewVector = -positionInView.xyz;
    gl_Position = projectionMatrix * positionInView;
  }
`;
const atmosphereFragment = /* glsl */ `
  varying vec3 normalInView;
  varying vec3 viewVector;
  void main() {
    vec3 normal = normalize(normalInView);
    float edge = pow(1.0 - max(dot(normal, normalize(viewVector)), 0.0), 3.1);
    float light = 0.35 + 0.65 * max(dot(normal, normalize(vec3(-0.5, 0.8, 0.35))), 0.0);
    gl_FragColor = vec4(0.35, 0.65, 0.94, edge * light * 0.72);
  }
`;

function World({ view, reduced }: { view: number; reduced: boolean }) {
  const { invalidate } = useThree();
  const material = useMemo(() => new MeshStandardMaterial({
    color: '#33536d', roughness: .85, emissive: '#efb76d', emissiveIntensity: 0,
  }), []);
  useEffect(() => {
    let disposed = false;
    const loader = new TextureLoader();
    // NASA Goddard SVS Blue Marble (2915) and NASA Earth Observatory Black Marble (2016).
    const day = loader.load('/images/earth-day.webp', texture => {
      if (disposed) { texture.dispose(); return; }
      texture.colorSpace = SRGBColorSpace;
      material.map = texture;
      material.color.set('#c4d6e6');
      material.needsUpdate = true;
      invalidate();
    }, undefined, () => {});
    const night = loader.load('/images/earth-night.webp', texture => {
      if (disposed) { texture.dispose(); return; }
      texture.colorSpace = SRGBColorSpace;
      material.emissiveMap = texture;
      material.emissiveIntensity = .82;
      material.needsUpdate = true;
      invalidate();
    }, undefined, () => {});
    return () => {
      disposed = true;
      material.map = null; material.emissiveMap = null; material.emissiveIntensity = 0;
      day.dispose(); night.dispose(); material.dispose();
    };
  }, [invalidate, material]);
  const borders = useMemo(() => {
    const vertices: Vector3[] = [];
    for (const ring of outlines) for (let i = 1; i < ring.length; i++) {
      vertices.push(point(ring[i-1][0], ring[i-1][1], 1.001), point(ring[i][0], ring[i][1], 1.001));
    }
    return new LineSegments(new BufferGeometry().setFromPoints(vertices), new LineBasicMaterial({ color: '#9aacca', transparent: true, opacity: .18 }));
  }, []);
  const arc = useMemo(() => {
    const vertices: Vector3[] = [];
    for (let i = 0; i < 52; i++) for (const t of [i / 52, (i + 1) / 52]) {
      vertices.push(cities[0].clone().lerp(cities[1], t).normalize().multiplyScalar(1.02 + Math.sin(t * Math.PI) * .19));
    }
    return new LineSegments(new BufferGeometry().setFromPoints(vertices), new LineBasicMaterial({ color: '#e6ba70' }));
  }, []);
  useEffect(() => () => {
    for (const line of [borders, arc]) { line.geometry.dispose(); (line.material as LineBasicMaterial).dispose(); }
  }, [borders, arc]);
  useEffect(() => { invalidate(); }, [view, reduced, invalidate]);
  const orbit = useMemo(() => new Vector3(), []);
  useFrame(({ camera, clock }, delta) => {
    const desired = orbit.copy(targets[view]);
    if (!view && !reduced) desired.applyAxisAngle(north, Math.sin(clock.elapsedTime * .27) * .11);
    if (reduced) camera.position.copy(desired);
    else camera.position.lerp(desired, 1 - Math.exp(-8 * Math.min(.05, delta)));
    camera.lookAt(0, 0, 0);
    if ((!view && !reduced) || camera.position.distanceToSquared(desired) > .0001) invalidate();
  });
  return <>
    <ambientLight intensity={.35} />
    <directionalLight position={[-1, 3, 3]} color="#b3d9ff" intensity={1.3} />
    <mesh material={material} rotation-y={-Math.PI / 2}><sphereGeometry args={[1, 64, 48]} /></mesh>
    <mesh scale={1.018}><sphereGeometry args={[1, 64, 48]} />
      <shaderMaterial vertexShader={atmosphereVertex} fragmentShader={atmosphereFragment}
        transparent depthWrite={false} blending={AdditiveBlending} />
    </mesh>
    <primitive object={borders} />
    <primitive object={arc} />
    {cities.map((position, index) => <mesh key={index} position={position}>
      <sphereGeometry args={[.017, 12, 8]} /><meshBasicMaterial color="#ffe3a2" />
    </mesh>)}
  </>;
}

class GlobeFallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}
export default function ProjectGlobe({ language }: { language: 'en' | 'ur' | 'tr' }) {
  const [view, setView] = useState(0);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const labels = { en: ['Pakistan', 'Türkiye'], ur: ['پاکستان', 'ترکیہ'], tr: ['Pakistan', 'Türkiye'] }[language];
  const mapLabel = { en: 'Globe view', ur: 'نقشے کا منظر', tr: 'Küre görünümü' }[language];
  return <>
    <div className="globe-view" aria-hidden="true">
      <GlobeFallback><Canvas frameloop="demand" dpr={[1, 1.25]} camera={{ fov: 40, position: targets[0].toArray() }}>
        <World view={view} reduced={reduced} />
      </Canvas></GlobeFallback>
    </div>
    <div className="globe-cities" role="group" aria-label={mapLabel}><span className="globe-controls-label">{mapLabel}</span>{labels.map((label, i) => <button key={label} type="button" aria-pressed={view === i+1}
      onClick={() => setView(view === i+1 ? 0 : i+1)}>{label}</button>)}</div>
  </>;
}
