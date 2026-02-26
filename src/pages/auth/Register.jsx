import "../../styles/auth.css";



export default function Register() {
  return (
    <div className="auth-container">
      <h1 className="site-title">Smart Restaurant</h1>
      <div className="auth-box">
        <h2>Create Account</h2>
        
        <form className="login-form">
        <input placeholder="Restaurant Name" />
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button  class="button" >Register</button>
        </form>
       
      </div>
    </div>
  );
}