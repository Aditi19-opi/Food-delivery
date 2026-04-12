import React from 'react'
import './header.css'

const Header = () => {
  return (
    <div className='header'>
        <div className="header-contents">
            <h2>Order your favourite food here</h2>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quas autem, officia nostrum culpa quia veniam iste ratione iure eaque commodi deleniti accusantium, repudiandae a vel sunt provident, quod esse incidunt!</p>
           <a href="#explore-menu"><button>View menu</button></a> 
        </div>
    </div>
  )
}

export default Header