import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

const Container = styled.div`
  min-height: 100vh;
  width: 100vw;
  background: linear-gradient(135deg, #1a1a1a 0%, #232526 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  font-family: 'Poppins', sans-serif;
  position: relative;
  overflow: hidden;
`;

const AnimatedWaves = styled(motion.svg)`
  position: absolute;
  left: 0; top: 0; width: 100vw; height: 100vh;
  z-index: 0;
  pointer-events: none;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  max-width: 1440px;
  margin: 0 auto;
  padding: clamp(1.2rem, 4vw, 2.5rem) clamp(1rem, 3vw, 3vw) clamp(0.8rem, 2vw, 1.5rem) clamp(1rem, 3vw, 3vw);
  z-index: 2;
  @media (max-width: 700px) {
    flex-direction: column;
    gap: 1.2rem;
    padding: 1.2rem 1vw 0.8rem 1vw;
  }
`;

const Logo = styled.div`
  font-size: clamp(1.2rem, 4vw, 2rem);
  font-weight: 700;
  color: #fff;
  letter-spacing: 1px;
`;

const NavLinks = styled.div`
  display: flex;
  gap: clamp(0.5rem, 2vw, 1.5rem);
  flex-wrap: wrap;
`;

const NavLink = styled.button`
  background: rgba(255,255,255,0.08);
  border: none;
  border-radius: 2rem;
  color: #fff;
  font-size: clamp(0.9rem, 2vw, 1rem);
  padding: 0.5em 1.5em;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s, color 0.2s;
  &:hover, &.active {
    background: #ff7c2b;
    color: #fff;
  }
`;

const Main = styled.main`
  flex: 1;
  width: 100vw;
  max-width: 1440px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  z-index: 2;
  margin-top: 2vh;
  @media (max-width: 700px) {
    margin-top: 1vh;
  }
`;

const Headline = styled(motion.h1)`
  font-size: clamp(2rem, 6vw, 3.5rem);
  font-weight: 700;
  color: #fff;
  margin-bottom: 1.2rem;
  letter-spacing: 0.5px;
`;

const Subheadline = styled(motion.p)`
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  color: #e0e0e0;
  margin-bottom: 2.5rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CTAGroup = styled(motion.div)`
  display: flex;
  gap: clamp(0.7rem, 2vw, 1.5rem);
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const CTAButton = styled.button`
  background: #fff;
  color: #232526;
  border: none;
  border-radius: 2rem;
  font-size: clamp(1rem, 2.5vw, 1.1rem);
  font-weight: 600;
  padding: 0.8em 2.2em;
  margin: 0.5em 0;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(255,124,43,0.08);
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  &:hover {
    background: #ff7c2b;
    color: #fff;
    box-shadow: 0 4px 16px rgba(255,124,43,0.18);
  }
`;

const CenterLogo = styled(motion.div)`
  position: absolute;
  left: 50%;
  top: 60%;
  transform: translate(-50%, -50%);
  z-index: 2;
`;

const AnimatedLogoSVG = styled(motion.svg)`
  width: clamp(60px, 8vw, 90px);
  height: clamp(60px, 8vw, 90px);
  filter: drop-shadow(0 0 32px #ff7c2b88);
`;

const FloatingLabels = styled.div`
  position: absolute;
  left: 0; right: 0; top: 0; bottom: 0;
  pointer-events: none;
  z-index: 3;
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const Label = styled(motion.div)`
  position: absolute;
  color: #fff;
  background: rgba(30,30,30,0.7);
  border-radius: 1.2rem;
  font-size: clamp(0.8rem, 2vw, 1rem);
  padding: 0.3em 1.1em;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(255,124,43,0.18);
  border: 1px solid rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transform: translate(-50%, -50%);
  & .label-text {
    position: relative;
    z-index: 2;
    background: linear-gradient(90deg, #fff 0%, #ffb347 50%, #fff 100%);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: ${shimmer} 2.5s linear infinite;
    font-weight: 700;
  }
`;

const GridLines = styled.svg`
  position: absolute;
  left: 0; top: 0; width: 100vw; height: 100vh;
  z-index: 1;
  pointer-events: none;
`;

// Fixed label positions (in SVG coordinates 1440x900, will scale to 100vw x 100vh)
const labelPositions = [
  { name: 'Secured', x: 120, y: 600 },
  { name: 'Light Speed', x: 350, y: 400 },
  { name: 'Encrypted', x: 700, y: 700 },
  { name: 'Center HUB', x: 800, y: 520 },
  { name: 'Local HUB', x: 1200, y: 380 },
  { name: 'System', x: 1300, y: 690 },
];

const Landing = () => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [wavePhase, setWavePhase] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 1440, height: 900 });
  const glassRef = useRef();

  // Responsive SVG size
  useEffect(() => {
    function updateDims() {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    }
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  // Animate wave phase for organic movement
  useEffect(() => {
    let frame;
    const animate = () => {
      setWavePhase((p) => p + 0.015);
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  // Ripple effect on click
  useEffect(() => {
    if (!ripples.length) return;
    const interval = setInterval(() => {
      setRipples((r) => r.filter((rp) => Date.now() - rp.t < 900));
    }, 200);
    return () => clearInterval(interval);
  }, [ripples]);

  // Freeform wave generator (sine/cosine based)
  function getWavePath({ phase = 0, amplitude = 80, freq = 2, baseY = 600, width = 1440, height = 900, points = 8, offsetY = 0 }) {
    let d = '';
    for (let i = 0; i <= points; i++) {
      const x = (width / points) * i;
      const y = baseY + Math.sin((i / points) * Math.PI * freq + phase) * amplitude + offsetY;
      d += i === 0 ? `M${x},${y}` : ` Q${x},${y} ${x},${y}`;
    }
    d += ` L${width},${height} L0,${height} Z`;
    return d;
  }

  // Circuit lines from center to each label
  const center = { x: dimensions.width / 2, y: dimensions.height * 0.44 };
  const circuitPaths = labelPositions.map((pos, i) => {
    // Scale label positions to current viewport
    const x = (pos.x / 1440) * dimensions.width;
    const y = (pos.y / 900) * dimensions.height;
    return {
      d: `M${center.x},${center.y} Q${(center.x + x) / 2},${(center.y + y) / 2 - 0.11 * dimensions.height} ${x},${y}`,
      to: { x, y },
      label: pos.name
    };
  });

  return (
    <Container ref={glassRef}
      onMouseMove={e => {
        const rect = glassRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setParallax({ x: x * 40, y: y * 40 });
      }}
      onClick={e => {
        const rect = glassRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setRipples(r => [...r, { x, y, t: Date.now() }]);
      }}
    >
      {/* Animated, multi-gradient, freeform SVG waves with parallax and ripple */}
      <AnimatedWaves viewBox={`0 0 ${dimensions.width} ${dimensions.height}`} width={dimensions.width} height={dimensions.height} preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffb347" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#ff7c2b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff7c2b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Main freeform wave */}
        <motion.path
          d={getWavePath({ phase: wavePhase, amplitude: 0.09 * dimensions.height, freq: 2, baseY: 0.67 * dimensions.height, width: dimensions.width, height: dimensions.height, points: 8, offsetY: parallax.y })}
          fill="url(#waveGrad1)"
          opacity="0.8"
          style={{ filter: 'blur(2px)' }}
        />
        {/* Upward wave */}
        <motion.path
          d={getWavePath({ phase: wavePhase + 1, amplitude: 0.07 * dimensions.height, freq: 2.5, baseY: 0.56 * dimensions.height, width: dimensions.width, height: dimensions.height, points: 8, offsetY: -parallax.x })}
          fill="url(#waveGrad2)"
          opacity="0.5"
          style={{ filter: 'blur(8px)' }}
        />
        {/* Diagonal left-up to right-down */}
        <motion.path
          d={getWavePath({ phase: wavePhase + 2, amplitude: 0.045 * dimensions.height, freq: 1.5, baseY: 0.61 * dimensions.height, width: dimensions.width, height: dimensions.height, points: 8, offsetY: parallax.x })}
          fill="url(#waveGrad1)"
          opacity="0.3"
          style={{ filter: 'blur(12px)' }}
        />
        {/* Diagonal right-up to left-down */}
        <motion.path
          d={getWavePath({ phase: wavePhase + 3, amplitude: 0.055 * dimensions.height, freq: 1.8, baseY: 0.44 * dimensions.height, width: dimensions.width, height: dimensions.height, points: 8, offsetY: -parallax.y })}
          fill="url(#waveGrad2)"
          opacity="0.25"
          style={{ filter: 'blur(16px)' }}
        />
        {/* Ripple effects */}
        {ripples.map((r, i) => (
          <motion.circle
            key={i}
            cx={r.x * (dimensions.width / window.innerWidth)}
            cy={r.y * (dimensions.height / window.innerHeight)}
            r={0}
            animate={{ r: [0, 80], opacity: [0.5, 0] }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            fill="none"
            stroke="#fffbe6"
            strokeWidth={2}
            style={{ pointerEvents: 'none' }}
          />
        ))}
      </AnimatedWaves>
      <Nav>
        <Logo>Recognito.</Logo>
        <NavLinks>
          <NavLink className="active">Home</NavLink>
          <NavLink>Private Key</NavLink>
          <NavLink>Product</NavLink>
          <NavLink>Solution</NavLink>
          <NavLink>Pricing</NavLink>
          <NavLink>Community</NavLink>
        </NavLinks>
        <NavLink style={{marginLeft: '2rem', background: '#fff', color: '#232526', fontWeight: 700}}>Join Beta</NavLink>
      </Nav>
      <Main>
        <Headline>Meet! Recognito<br/>Built for a secure Web3 future.</Headline>
        <Subheadline>
          Empowering blockchain networks with top-tier validation, RPC, and IBC relayers—built for decentralized scale.
        </Subheadline>
        <CTAGroup>
          <CTAButton>Apply for Beta</CTAButton>
          <CTAButton style={{background: 'rgba(255,255,255,0.08)', color: '#fff'}}>Learn more</CTAButton>
        </CTAGroup>
        <CenterLogo>
          <AnimatedLogoSVG viewBox="0 0 90 90">
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.7"/>
              <stop offset="60%" stopColor="#ff7c2b" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0.9"/>
            </radialGradient>
          </AnimatedLogoSVG>
        </CenterLogo>
        <FloatingLabels>
          {labelPositions.map((pos, i) => {
            const x = (pos.x / 1440) * dimensions.width;
            const y = (pos.y / 900) * dimensions.height;
            return (
              <Label
                key={pos.name}
                style={{ 
                  left: `${(x / dimensions.width) * 100}%`, 
                  top: `${(y / dimensions.height) * 100}%`
                }}
                animate={{ y: [0, -10, 0], opacity: [0, 1, 1, 0.8, 1] }}
                transition={{ duration: 4 + i * 0.2, repeat: Infinity, delay: i * 0.3 }}
              >
                <span className="label-text">{pos.name}</span>
              </Label>
            );
          })}
        </FloatingLabels>
        {/* SVG overlay for circuit lines and nodes */}
        <GridLines width={dimensions.width} height={dimensions.height} style={{ left: 0, top: 0 }}>
          <g>
            {circuitPaths.map((c, idx) => (
              <React.Fragment key={c.label}>
                <motion.path
                  d={c.d}
                  stroke="#ffb347"
                  strokeWidth={2.5}
                  fill="none"
                  style={{ filter: 'drop-shadow(0 0 8px #ffb347cc)' }}
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 2.5 + idx * 0.3, repeat: Infinity, repeatType: 'reverse', delay: idx * 0.2 }}
                />
                <motion.circle
                  cx={c.to.x}
                  cy={c.to.y}
                  r={11}
                  fill="#ffb347"
                  stroke="#fff"
                  strokeWidth={1.5}
                  style={{ filter: 'drop-shadow(0 0 18px #ffb347cc)' }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                />
              </React.Fragment>
            ))}
          </g>
        </GridLines>
      </Main>
    </Container>
  );
};

export default Landing; 