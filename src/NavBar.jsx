import { Link } from "react-router-dom";

function NavBar(){

    return(
        <nav className="bg-black w-full h-20 flex justify-between items-center p-2 ">
            
            <h1 className="text-purple-500 text-4xl font-[silkscreen]">MovieSite</h1>
            
            <div className="flex 
                          text-white 
                            gap-4
                            font-bold
                            mx-2">
                <Link to="/" >Home</Link>
                <Link to="/favorites">Favorites</Link>
            </div>
        </nav>
    );
}

export default NavBar