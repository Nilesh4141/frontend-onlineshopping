import React, { createContext, useState, useContext } from "react";



const SearchContext = createContext()

const SearchProvider = ({children})=>{
    const[search, setSearch] =useState({
        keyboard:"",
        result:[]
    })

    return(
        <SearchContext.Provider value={[search,setSearch]}>
            {children}
        </SearchContext.Provider>
    )
}
const useSearch = () => useContext(SearchContext)
export{useSearch, SearchProvider}