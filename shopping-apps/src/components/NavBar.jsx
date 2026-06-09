//import React from 'react'

import { Link } from "react-router-dom"

const NavBar = () => {
  return (
    <div>
       
       <nav class="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark" >
             <div class="container-fluid">
                <Link class="navbar-brand" to="/">Shopping Cart</Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <Link class="nav-link active" aria-current="page" to="/car">Car</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link active" aria-current="page" to="/lap">Laptop</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link active" aria-current="page" to="/shoe">Shoe</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link active" aria-current="page" to="/bag">Bag</Link>
                        </li>
                    </ul>
            
                </div>
            </div>
        </nav>
    </div>
  )
}

export default NavBar
