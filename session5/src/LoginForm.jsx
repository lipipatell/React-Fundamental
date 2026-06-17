import React, { useState } from "react";

function LoginForm(){

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");


  function submitForm(e){

    e.preventDefault();


    alert(
      "Username: " + username +
      "\nPassword: " + password
    );


    // Clear input after submit
    setUsername("");
    setPassword("");

  }


  return(
    <div>

      <h2>Login Form</h2>


      <form onSubmit={submitForm}>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <br/><br/>


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />


        <br/><br/>


        <button type="submit">
          Login
        </button>


      </form>

    </div>
  );
}

export default LoginForm;