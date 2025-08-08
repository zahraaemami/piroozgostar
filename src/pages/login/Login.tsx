import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { login } from "../../services/api"

type LoginFormData = {
  username: string
  password: string
}

export default function LoginForm() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>()

  const [generalError, setGeneralError] = useState("")
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    if (generalError) {
      setShowToast(true)
      const timeout = setTimeout(() => {
        setShowToast(false)
        setGeneralError("")
      }, 4000)
      return () => clearTimeout(timeout)
    }
  }, [generalError])

  const onSubmit = async (data: LoginFormData) => {
    setGeneralError("")
    try {
      const res = await login(data.username, data.password)
      if (res?.access) {
        localStorage.setItem("access", res.access)
        navigate("/")
      }
    } catch (error: any) {
      const resp = error
      if (resp && typeof resp === "object" && !Array.isArray(resp)) {
        Object.entries(resp as Record<string, unknown>).forEach(
          ([key, val]) => {
            if (key in data) {
              setError(key as keyof LoginFormData, {
                type: "server",
                message: Array.isArray(val)
                  ? String(val[0])
                  : typeof val === "string"
                  ? val
                  : "خطای نامشخص",
              })
            } else if (key === "non_field_errors" || key === "detail") {
              setGeneralError(
                Array.isArray(val) ? val[0] : String(val)
              )
            }
          }
        )
      } else {
        setGeneralError("خطای ناشناخته‌ای رخ داده است.")
      }
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-black bg-opacity-80">
      {showToast && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded shadow z-50">
          {generalError}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-lg w-80 relative"
      >
        {/* آیکن قفل */}
        <div className="flex justify-center mb-6">
          <div className="bg-blue-500 p-3 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6-6V9a6 6 0 1112 0v2m-6 6h6a2 2 0 002-2v-4a2 2 0 00-2-2h-6a2 2 0 00-2 2v4a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>

        {/* فیلد نام کاربری */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">
            نام‌کاربری <span className="text-red-500">*</span>
          </label>
          <input
            {...register("username")}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" dir="ltr"
          />
          {errors.username && (
            <p className="text-red-500 mt-1 text-sm">{errors.username.message}</p>
          )}
        </div>

        {/* فیلد رمز عبور */}
        <div className="mb-6">
          <label className="block text-gray-700 text-sm mb-1">
            رمز عبور <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            {...register("password")}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" dir="ltr"
          />
          {errors.password && (
            <p className="text-red-500 mt-1 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* دکمه ورود */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition"
        >
          {isSubmitting ? "در حال ورود..." : "ورود"}
        </button>
      </form>
    </div>
  )
}
