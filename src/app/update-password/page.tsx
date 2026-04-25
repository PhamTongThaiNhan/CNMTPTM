import { UpdatePasswordForm } from '@/components/auth/update-password-form'

export default function UpdatePasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Cập nhật mật khẩu</h2>
          <p className="mt-2 text-gray-600">
            Vui lòng nhập mật khẩu mới cho tài khoản của bạn
          </p>
        </div>
        <UpdatePasswordForm />
      </div>
    </div>
  )
}
