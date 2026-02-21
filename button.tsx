// "use client";

// import React from "react";

// type ButtonProps = {
//   children: React.ReactNode;
//   loading?: boolean;
//   leftIcon?: React.ReactNode;
//   rightIcon?: React.ReactNode;
//   className?: string;
// } & React.ButtonHTMLAttributes<HTMLButtonElement>;

// export default function Button({
//   children,
//   loading = false,
//   leftIcon,
//   rightIcon,
//   className = "",
//   disabled,
//   ...rest
// }: ButtonProps) {


//   console.log(children,loading);
  
//   return (
//     <button
//       disabled={disabled || loading}
//       className={`inline-flex items-center justify-center gap-2 
//       bg-linear-to-br from-indigo-600 via-purple-600 to-blue-500 
//       text-white px-6 py-2 rounded-xl font-medium shadow-md
//       hover:shadow-lg hover:scale-105 active:scale-95
//       transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed
//       ${className}`}
//       {...rest}
//     >
//       {/* Loading spinner */}
//       {loading && (
//         <span className="h-4 w-4 border-2 border-white/70 border-t-white rounded-full animate-spin" />
//       )}

//       {!loading && leftIcon}

//       <span>{children}</span>

//       {!loading && rightIcon}
//     </button>
//   );
// }