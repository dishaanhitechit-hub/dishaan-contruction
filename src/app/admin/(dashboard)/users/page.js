'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Loader2, Shield, ShieldCheck, Eye } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { adminUserSchema } from '@/lib/validation'
import { format } from 'date-fns'

const roleLabels = {
  super_admin: { label: 'Super Admin', color: 'bg-red-100 text-red-700' },
  content_admin: { label: 'Content Admin', color: 'bg-blue-100 text-blue-700' },
  viewer: { label: 'Viewer', color: 'bg-gray-100 text-gray-700' }
}

export default function UsersAdmin() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  async function fetchUsers() {
    setLoading(true)
    const res = await fetch('/api/users')
    if (res.ok) setUsers(await res.json())
    else toast.error('Access denied — super admin only')
    setLoading(false)
  }

  useEffect(() => { fetchUsers() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/users/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('User deleted'); fetchUsers() }
    else { const err = await res.json(); toast.error(err.error || 'Failed') }
  }

  async function toggleActive(user) {
    await fetch(`/api/users/${user.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !user.isActive })
    })
    toast.success(user.isActive ? 'User deactivated' : 'User activated')
    fetchUsers()
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Admin Users</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage admin accounts and roles</p>
        </div>
        <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto">
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : users.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">No users found (requires super admin access)</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">User</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Role</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Status</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden lg:table-cell">Last Login</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(user => {
                const role = roleLabels[user.role] || roleLabels.viewer
                return (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-2.5">
                      <div className="text-[13px] font-medium text-slate-800">{user.name}</div>
                      <div className="text-[11px] text-slate-400">{user.email}</div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${role.color}`}>{role.label}</span>
                    </td>
                    <td className="px-4 py-2.5 hidden md:table-cell">
                      <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${user.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden lg:table-cell">
                      {user.lastLoginAt ? format(new Date(user.lastLoginAt), 'MMM d, yyyy h:mm a') : 'Never'}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => toggleActive(user)} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors" title={user.isActive ? 'Deactivate' : 'Activate'}>
                          {user.isActive ? <ShieldCheck className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                        </button>
                        <button onClick={() => { setEditing(user); setDialogOpen(true) }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Pencil className="w-4 h-4" /></button>
                        <AlertDialog>
                          <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader><AlertDialogTitle>Delete User</AlertDialogTitle><AlertDialogDescription>This will permanently delete the admin account for {user.name}.</AlertDialogDescription></AlertDialogHeader>
                            <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDelete(user.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction></AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>{editing ? 'Edit User' : 'Create Admin User'}</DialogTitle></DialogHeader>
          <UserForm user={editing} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchUsers() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function UserForm({ user, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(adminUserSchema),
    defaultValues: user ? { name: user.name, email: user.email, role: user.role, password: '' } : { role: 'content_admin' }
  })

  async function onSubmit(data) {
    try {
      if (user && !data.password) delete data.password
      const url = user ? `/api/users/${user.id}` : '/api/users'
      const res = await fetch(url, { method: user ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(user ? 'Updated' : 'User created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Full Name</label>
        <input {...register('name')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Email</label>
        <input {...register('email')} type="email" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">
          Password {user && <span className="text-gray-400 font-normal">(leave blank to keep current)</span>}
        </label>
        <input {...register('password')} type="password" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        {errors.password && <p className="text-[11px] text-red-500 mt-1">{errors.password.message}</p>}
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Role</label>
        <select {...register('role')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
          <option value="super_admin">Super Admin</option>
          <option value="content_admin">Content Admin</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>
      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50">
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {user ? 'Update' : 'Create User'}
        </button>
      </div>
    </form>
  )
}
