import React from 'react'

export const Logo = () => {
    return (
        <div className="flex items-center justify-center bg-transparent">
          <div className="grid grid-cols-3 gap-2">
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 text-slate-500 animate-[scale_0.8s_ease-in-out_infinite] hover:scale-110 border transition-transform"
            style={{
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
        </div>
      );
}
