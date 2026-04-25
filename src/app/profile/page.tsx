import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ProfileForm } from '@/components/profile/profile-form'

export default async function ProfilePage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Lấy profile của user
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) {
    console.error('Error fetching profile:', error)
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Hồ sơ cá nhân</h1>

      <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
        <div className="mb-6 pb-6 border-b border-gray-200">
          <p className="text-sm text-gray-500">Email</p>
          <p className="text-gray-900 font-medium">{user.email}</p>
        </div>

        <ProfileForm profile={profile} />
      </div>
    </main>
  )
}
