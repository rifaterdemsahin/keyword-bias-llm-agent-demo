import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring } from 'remotion';

export const Scene1_Intro = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const scale = spring({ frame, fps: 30, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0d2040 100%)', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, transform: `scale(${scale})`, textAlign: 'center' }}>
        <div style={{ fontSize: 56, fontFamily: 'monospace', fontWeight: 'bold', color: '#00d4aa', marginBottom: 20 }}>
          Keyword Bias
        </div>
        <div style={{ fontSize: 24, fontFamily: 'monospace', color: '#d0d0e0', marginBottom: 30 }}>
          LLM Base Training Overrides Tool Descriptions
        </div>
        <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#e94560' }}>
          'account' keyword → Wrong function call
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene2_NaiveFails = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const x = interpolate(frame, [40, 80], [100, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #1a0a0a 0%, #2a0d15 100%)', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, textAlign: 'center' }}>
        <div style={{ fontSize: 48, fontFamily: 'monospace', fontWeight: 'bold', color: '#e94560', marginBottom: 20 }}>
          Naive: Keyword Match → Escalate
        </div>
        <div style={{ fontSize: 20, fontFamily: 'monospace', color: '#d0a0a0', marginBottom: 15 }}>
          /\baccount\b/i triggers getCustomer() first
        </div>
        <div style={{ fontSize: 16, fontFamily: 'monospace', color: '#e94560', transform: `translateX(${x}px)` }}>
          78% escalation rate
        </div>
        <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#d0a0a0', marginTop: 20 }}>
          Context pollution - Token waste - Wrong tool
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene3_ResilientSucceeds = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const pillar1 = spring({ frame: frame - 30, fps: 30, config: { damping: 200 } });
  const pillar2 = spring({ frame: frame - 45, fps: 30, config: { damping: 200 } });
  const pillar3 = spring({ frame: frame - 60, fps: 30, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0a1a0d 0%, #0d2a15 100%)', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, textAlign: 'center' }}>
        <div style={{ fontSize: 44, fontFamily: 'monospace', fontWeight: 'bold', color: '#4ade80', marginBottom: 30 }}>
          Resilient: Three Pillars
        </div>
        <div style={{ display: 'flex', gap: 30 }}>
          <div style={{ padding: 20, border: '2px solid #4ade80', borderRadius: 10, background: '#0a1a10', transform: `scale(${pillar1})` }}>
            <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#4ade80' }}>Context:Fork</div>
            <div style={{ fontSize: 12, fontFamily: 'monospace', color: '#80b090' }}>Sandbox</div>
          </div>
          <div style={{ padding: 20, border: '2px solid #4ade80', borderRadius: 10, background: '#0a1a10', transform: `scale(${pillar2})` }}>
            <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#4ade80' }}>Allowed-Tools</div>
            <div style={{ fontSize: 12, fontFamily: 'monospace', color: '#80b090' }}>Shield</div>
          </div>
          <div style={{ padding: 20, border: '2px solid #4ade80', borderRadius: 10, background: '#0a1a10', transform: `scale(${pillar3})` }}>
            <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#4ade80' }}>Argument-Hint</div>
            <div style={{ fontSize: 12, fontFamily: 'monospace', color: '#80b090' }}>Filter</div>
          </div>
        </div>
        <div style={{ fontSize: 20, fontFamily: 'monospace', color: '#4ade80', marginTop: 25 }}>
          93% correct tool selection
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene4_Metrics = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const leftWidth = interpolate(frame, [40, 80], [0, 280], { extrapolateRight: 'clamp' });
  const rightWidth = interpolate(frame, [40, 80], [0, 450], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0a0a1a 0%, #0d1b2a 100%)', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, textAlign: 'center' }}>
        <div style={{ fontSize: 40, fontFamily: 'monospace', fontWeight: 'bold', color: '#facc15', marginBottom: 30 }}>
          Side-by-Side Metrics
        </div>
        <div style={{ display: 'flex', gap: 50, justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontFamily: 'monospace', color: '#e94560', fontWeight: 'bold' }}>Naive</div>
            <div style={{ width: 300, height: 30, background: '#1a1a3e', borderRadius: 5, margin: '10px 0', overflow: 'hidden' }}>
              <div style={{ width: leftWidth, height: '100%', background: '#e94560', borderRadius: 5, transition: 'width 1s' }} />
            </div>
            <div style={{ fontSize: 14, fontFamily: 'monospace', color: '#d0a0a0' }}>30% correct</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontFamily: 'monospace', color: '#4ade80', fontWeight: 'bold' }}>Resilient</div>
            <div style={{ width: 300, height: 30, background: '#1a2a1a', borderRadius: 5, margin: '10px 0', overflow: 'hidden' }}>
              <div style={{ width: rightWidth, height: '100%', background: '#4ade80', borderRadius: 5, transition: 'width 1s' }} />
            </div>
            <div style={{ fontSize: 14, fontFamily: 'monospace', color: '#a0d0b0' }}>93% correct</div>
          </div>
        </div>
        <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#00d4aa', marginTop: 25 }}>
          74% token reduction | 100% destructive actions blocked
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene5_Conclusion = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const scale = spring({ frame, fps: 30, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0d0d1a 0%, #151530 100%)', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, textAlign: 'center' }}>
        <div style={{ fontSize: 44, fontFamily: 'monospace', fontWeight: 'bold', color: '#e94560', marginBottom: 20 }}>
          Design for Semantics
        </div>
        <div style={{ fontSize: 22, fontFamily: 'monospace', color: '#d0d0e0', marginBottom: 15 }}>
          Root Cause: Base Training Bias
        </div>
        <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#a0a0d0', marginBottom: 10 }}>
          Intent Parse First, Not Keyword Match
        </div>
        <div style={{ fontSize: 18, fontFamily: 'monospace', color: '#a0a0d0', marginBottom: 10 }}>
          Structured Escalation Contracts
        </div>
        <div style={{ fontSize: 24, fontFamily: 'monospace', color: '#facc15', marginTop: 20, transform: `scale(${scale})` }}>
          Build Robust AI Agents
        </div>
      </div>
    </AbsoluteFill>
  );
};
