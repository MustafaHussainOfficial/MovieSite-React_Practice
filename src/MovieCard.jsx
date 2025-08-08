import { useState } from "react"
import { motion } from "framer-motion"

function MovieCard({movie}){



    return (
        <>
        <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-black 
                    w-50 h-65 
                    max-sm:w-55 
                    rounded-2xl 
                    p-1 
                    justify-center
                    shadow-2xl">
            
                <div className="
                                w-full h-[80%] 
                                mx-auto 
                                rounded-2xl">
                    <img className="w-full h-full object-cover object-center rounded-2xl" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                </div>
                <div className="mx-1 w-full">
                    <p className="text-white text-lg font-sans font-bold truncate">{movie.title}</p>
                    <p className="text-gray-400 text-sm">{movie.release_date}</p>
                </div>
            
        </motion.div>
        </>
    )
}

export default MovieCard 