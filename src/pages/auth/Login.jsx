import "../../styles/auth.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState(""); // لإظهار رسائل الخطأ للمستخدم
  
  const { login, loading } = useAuth(); // استخراج loading من الـ Context
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(""); // تصغير الرسالة عند المحاولة من جديد
    
    try {
      // الـ login الآن يعيد بيانات المستخدم بعد التعديل اللي عملناه في الـ Context
      const user = await login({ email, password });
      
      // التوجيه الذكي بناءً على الـ Role
      if (user?.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/order"); // التوجيه لصفحة الأوردرز لو يوزر عادي
      }
      
    } catch (error) {
      setErrorMsg("Invalid email or password. Please try again.");
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="auth-container">
      <h1 className="site-title">Smart Restaurant</h1>
      
      <div className="auth-box">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2 className="login-title">Login</h2>
          
          {/* إظهار رسالة خطأ بسيطة في الواجهة */}
          {errorMsg && <p style={{ color: '#ff4d4d', fontSize: '14px', textAlign: 'center' }}>{errorMsg}</p>}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading} // تعطيل الإدخال أثناء التحميل
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />

          {/* تغيير نص الزرار أثناء التحميل */}
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="login-footer">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}