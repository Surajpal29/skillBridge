"use client"

export default function Loading() {
  console.log("hlo");
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-blue-500">
      <div className="flex flex-col items-center gap-6">
        
        {/* Logo circle */}
        <div className="relative">
          <div className="h-24 w-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl">
            <span className="text-white text-2xl font-bold">SB</span>
          </div>

          {/* Spinner ring */}
          <div className="absolute inset-0 rounded-full border-4 border-white/30 border-t-white animate-spin"></div>
        </div>

        {/* App name */}
        <div className="text-center">
          <h1 className="text-white text-3xl font-bold tracking-wide">
            Skill Bridge
          </h1>
          <p className="text-white/80 text-sm mt-1">
            Connecting talent with opportunity...
          </p>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2">
          <span className="h-2 w-2 rounded-full bg-white animate-bounce"></span>
          <span className="h-2 w-2 rounded-full bg-white animate-bounce [animation-delay:0.2s]"></span>
          <span className="h-2 w-2 rounded-full bg-white animate-bounce [animation-delay:0.4s]"></span>
        </div>

      </div>
    </div>
  );
}