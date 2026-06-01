import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import styles from './SignupPage.module.css'

export default function SignupPage() {
  const [name, setName] = useState('')               
  const [email, setEmail] = useState('')             
  const [password, setPassword] = useState('')       
  const [confirmPassword, setConfirmPassword] = useState('') 
  const [error, setError] = useState('')             
  const [loading, setLoading] = useState(false)     

  const { register } = useAuth()
  const navigate = useNavigate()

  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      return setError('Mật khẩu không khớp')
    }

    if (password.length < 6) {
      return setError('Mật khẩu phải có ít nhất 6 ký tự')
    }

    setLoading(true)
    try {
      await register(name, email, password)
      navigate('/') 
    } catch (err) {
      setError(err.message || 'Đăng ký thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Tạo tài khoản</h1>
        <p className={styles.subtitle}>Đăng ký để sử dụng Time Tracker</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Họ tên</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)}
              placeholder="Nguyễn Văn A" required />
          </div>
          <div className={styles.field}>
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="email@example.com" required />
          </div>
          <div className={styles.field}>
            <label>Mật khẩu</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Ít nhất 6 ký tự" required />
          </div>
          <div className={styles.field}>
            <label>Xác nhận mật khẩu</label>
            <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Nhập lại mật khẩu" required />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Đang đăng ký...' : 'Đăng ký'}
          </button>
        </form>

        <p className={styles.switch}>
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  )
}
