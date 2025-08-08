import { useState, useEffect, useContext } from "react";
import MovieCard from "../MovieCard";
import { getPopularMovies, searchMovies } from "../services/api.js";

function Home(){

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadPopulatMovies() {
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }
            catch(err){
                console.error(err);
                setError("Failed to load movies...");
            }
            finally{
                setLoading(false);
            }
        }
        loadPopulatMovies(); 
    }, []);

    

    return(
        <div className='grid 
                    grid-cols-[repeat(auto-fill,_minmax(180px,_1fr))] 
                    gap-4 
                    p-4'>
            {loading ? <div className="text-2xl font-bold text-white">Loading...</div>:
                movies.map(movie => 
                   <MovieCard movie={movie} key={movie.id} />)
            }
     
        </div>
    );
}


export default Home