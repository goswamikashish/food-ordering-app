import { Navigate, useNavigate } from "react-router-dom";

export const Signup=()=>{
    const navigate=useNavigate();

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("Signup successfully!!");
        navigate("/");
    }
    return(
        <div className="Ls-container" style={{marginTop:'100px', textAlign:'center'}}>
        <h2>create new account</h2>
        <form className="Ls-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" required/><br/>
            <input type="email" placeholder="Email" required/><br/>
            <input type="password" placeholder="Password" required/><br/>
            <button type="submit" className="Ls-btn">Sign Up</button>
        </form>
        <p>Already have an account? <span onClick={()=>Navigate('/login')} style={{cursor:'pointer',color:'#ff4d4d'}}></span></p>

    </div>
        

        
    )
}

    
    
    


export default Signup;