import { NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import { useContext } from "react";
import Light from '../icons/light_mode_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg';
import Dark from '../icons/contrast_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg';


function Nav(){


  const { theme,setTheme}= useContext(ThemeContext);

  console.log(theme);

  let myStyle = {};
  if(theme === 'light'){
    myStyle={
      background:'#DB7093'
    }
  }
  else if(theme==='dark'){
    myStyle ={
      background: ' #9966CC'
    }
  }

return (<>
    <header>
    <nav className="navbar navbar-expand-sm  navbar-light"
    style={myStyle}
    // onClick={()=>setTheme('dark')}
    >
  <div className="container-fluid">
    <ul className="navbar-nav">
      <li className="nav-item">
        <NavLink className="nav-link active" to={"/home"}>Home</NavLink>
      </li>
     <li className="nav-item">
        <NavLink className="nav-link" to={"/about"}>About</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/contact"}>Contactus</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link " to={"/reg"}>Register</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link " to={"/login"}>Login</NavLink>
      </li>

      <img src ={Light}
      onClick={()=>setTheme('Dark')}
      alt="Light"
      />
       <img src ={Dark}
       onClick={()=>setTheme('Light')}
       alt="Dark"
       />


    </ul>
  </div>
</nav>
     </header>
     <main>
        <Outlet />
     </main>
    </>)
}

export default Nav;