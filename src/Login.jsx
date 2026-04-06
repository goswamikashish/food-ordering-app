export const Login=()=>(
    <div className="Ls-container" style={{marginTop:'100px', textAlign:'center'}}>
        <h2>login to foodyfyy</h2>
        <form className="Ls-form">
            <input type="email" placeholder="Email" required/> <br/>
             <input type="password" placeholder="Password" required/> <br/>
              <button type="submit" className="Ls-btn">Login</button>
        </form>
        <p>don't have an account? <a href="/signup">Sign Up</a></p>

    </div>

)

export default Login;
