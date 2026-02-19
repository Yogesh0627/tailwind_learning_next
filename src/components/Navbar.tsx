import React from 'react'

const Navbar = () => {

    const links = [
        {
            title: "Guide",
            href: "#"
        },{
            title: "Pricing",
            href: "#"
        },{
            title: "Login",
            href: "#"
        }
    ]
  return (
    <div className='navbar-root'>
        <div className='logo'>Fintech</div>
        <div className='links'>
            {links.map((link, index)=>(
                <a className='link-items' href={link.href} key={link.title}>{link.title}</a>
            ))}

            <button className='btn'>Start free trial</button>
        </div>
    </div>
  )
}

export default Navbar