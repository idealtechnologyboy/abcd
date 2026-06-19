import React from 'react';

export default function BackgroundSparks() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[#060913]" />
      
      {/* Cyber grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(157, 78, 221, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(157, 78, 221, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Floating Spark 1 - Large Purple Glow */}
      <div 
        className="absolute rounded-full filter blur-[120px] mix-blend-screen opacity-[0.22] animate-float"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, #9d4edd 0%, rgba(6, 9, 19, 0) 70%)',
          top: '-10%',
          left: '10%',
          animationDuration: '16s'
        }}
      />

      {/* Floating Spark 2 - Gold Glow */}
      <div 
        className="absolute rounded-full filter blur-[150px] mix-blend-screen opacity-[0.15] animate-float"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, #ffb703 0%, rgba(6, 9, 19, 0) 70%)',
          bottom: '10%',
          right: '-5%',
          animationDuration: '22s'
        }}
      />

      {/* Floating Spark 3 - Deep Pink Brain Spark */}
      <div 
        className="absolute rounded-full filter blur-[100px] mix-blend-screen opacity-[0.12] animate-float"
        style={{
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, #ff007f 0%, rgba(6, 9, 19, 0) 70%)',
          top: '40%',
          left: '60%',
          animationDuration: '18s'
        }}
      />

      {/* Subtle dust particles */}
      <div className="absolute inset-0 opacity-[0.15]">
        <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-neon-purple rounded-full animate-pulse" />
        <div className="absolute top-3/4 left-1/3 w-1 h-1 bg-neon-pink rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-neon-gold rounded-full animate-pulse" style={{ animationDelay: '3s' }} />
        <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-neon-purple rounded-full animate-pulse" style={{ animationDelay: '0.8s' }} />
      </div>
    </div>
  );
}
