import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollSequence() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100% load progress
  
  const frameCount = 480;
  
  // Create an object to hold the current frame index for GSAP to animate
  const playhead = { frame: 0 };
  const images = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // Resize canvas to match window while maintaining aspect ratio
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };
    window.addEventListener('resize', resizeCanvas);

    // Load images
    let loadedCount = 0;
    let isInitialized = false;
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Using public folder path. Files are named platinum 1mobile view.png etc.
      img.src = `/sequence/platinum ${i}mobile view.png`;
      img.onload = () => {
        loadedCount++;
        if (!isInitialized) {
          setProgress(Math.floor((loadedCount / 10) * 100)); // Show progress for first 10 frames
        }
        
        // Make the website very fast by loading the rest in the background
        if (loadedCount >= 10 && !isInitialized) {
          isInitialized = true;
          setLoaded(true);
          resizeCanvas();
          initScrollTrigger();
        }
      };
      images.current.push(img);
    }

    const render = () => {
      if (!images.current[playhead.frame]) return;
      const img = images.current[playhead.frame];
      
      // Calculate aspect ratio to cover the screen (like object-fit: cover)
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;  
      
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, 0, 0, img.width, img.height,
                        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    };

    const initScrollTrigger = () => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5, // Smooth scrubbing
        onUpdate: self => {
          // Map scroll progress to frame index
          const frame = Math.floor(self.progress * (frameCount - 1));
          playhead.frame = frame;
          requestAnimationFrame(render);
        }
      });
    };

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} style={{ height: '800vh', width: '100%', position: 'relative' }}>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: -2 }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        
        {!loaded && (
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
            backgroundColor: '#000', display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center', color: '#d4af37',
            zIndex: 10
          }}>
            <h2 style={{ fontFamily: 'var(--font-primary)' }}>Loading Experience</h2>
            <div style={{ width: '200px', height: '4px', background: '#333', marginTop: '20px', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: '#d4af37', transition: 'width 0.1s' }} />
            </div>
            <p style={{ marginTop: '10px' }}>{progress}%</p>
          </div>
        )}
      </div>
    </div>
  );
}
