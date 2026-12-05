// 'use client'

// import { useState } from 'react'
// import { useRouter, useSearchParams } from 'next/navigation'
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { loginSchema } from '@/lib/validation'
// import { toast } from 'sonner'
// import { Loader2, Eye, EyeOff } from 'lucide-react'

// export default function AdminLoginPage() {
//   const router = useRouter()
//   const searchParams = useSearchParams()
//   const [showPassword, setShowPassword] = useState(false)
//   const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
//     resolver: zodResolver(loginSchema)
//   })

//   async function onSubmit(data) {
//     try {
//       const res = await fetch('/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(data)
//       })

//       if (!res.ok) {
//         const err = await res.json()
//         throw new Error(err.error || 'Login failed')
//       }

//       toast.success('Welcome back!')
//       const redirectTo = searchParams.get('from') || '/admin'
//       window.location.href = redirectTo
//     } catch (err) {
//       toast.error(err.message)
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
//       <div className="w-full max-w-sm px-8">
//         <div className="text-center mb-8">
//           <div className="w-11 h-11 mx-auto mb-4 bg-[#1B2430] flex items-center justify-center text-white font-semibold text-sm">
//             D
//           </div>
//           <h1 className="text-lg font-semibold text-slate-800">Admin Login</h1>
//           <p className="text-[13px] text-slate-500 mt-0.5">Enter your credentials to access the dashboard</p>
//         </div>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//           <div>
//             <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Email</label>
//             <input
//               {...register('email')}
//               type="email"
//               className="w-full px-3.5 py-2 text-[13px] border border-slate-200 rounded outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="admin@example.com"
//             />
//             {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email.message}</p>}
//           </div>

//           <div>
//             <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Password</label>
//             <div className="relative">
//               <input
//                 {...register('password')}
//                 type={showPassword ? 'text' : 'password'}
//                 className="w-full px-3.5 py-2 pr-10 text-[13px] border border-slate-200 rounded outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="Enter your password"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//               >
//                 {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//               </button>
//             </div>
//             {errors.password && <p className="text-[11px] text-red-500 mt-1">{errors.password.message}</p>}
//           </div>

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className="w-full px-4 py-2 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-50 flex items-center justify-center gap-2 transition-colors"
//           >
//             {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
//             Sign In
//           </button>
//         </form>

//         <p className="text-center text-[11px] text-slate-400 mt-8">
//           Authorized personnel only
//         </p>
//       </div>
//     </div>
//   )
// }

import { Suspense } from 'react'
import AdminLoginPage from './AdminLoginPage'


export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
          <div className="w-6 h-6 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin" />
        </div>
      }
    >
      <AdminLoginPage/>
    </Suspense>
  )
}
