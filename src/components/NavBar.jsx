const NavBar = () => {
  return (
    <header>
        <nav>
           <img src="/logo.svg" alt="Apple logo" />
           <ul>
            {[
                { label:'Store'},
                { label:'Mac'},
                { label:'iPhone'},
                { label:'Watch'},
                {label:'Vesion'},
                { label:'AirPods'}
            ].map(({label}) => (
                <li key={label}>
                    <a href={label}></a>{label}
                </li>
            ))}
           </ul>
           <div className="flex-center gap-3">
             <button>
                <img src="/search.svg" alt="Search" />
             </button>
             <button>
                <img src="/cart.svg" alt="Cart" />
             </button>
           </div>
        </nav>
    </header>
  )
}

export default NavBar