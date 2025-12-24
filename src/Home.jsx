import React, { useEffect, useState } from 'react'
import Header from './components/Header';
import Footer from './components/Footer';
import Input from './components/Input';
import Button from './components/Button';
import CardList from './components/CardList';
import Error from './components/Error';
import Loading from "./components/Loading";

const Home = () => {
    const [initData,setInitData]=useState([]);
    const [characters,setCharacters]=useState([]);
    const [searchCharacters,setSearchCharacters]=useState("");
    const [noResults,setNoResults]=useState(false);
    const [totalCharacters,setTotalCharacters]=useState();
    const [totalPages,setTotalPages]=useState();
    const [currentPage,setCurrentPage]=useState(1);
    const [loading,setLoading]=useState(false);

    const getSearchCharacters=(e)=>{
      console.log(e.target.value);
      const value=e.target.value;
      setSearchCharacters(value);
      updateList(value);
    }
    const updateList=(searchValue)=>{
      if(searchValue && searchValue.trim()!==""){
        const searchResults=initData.filter((character)=>{
          return character.name.toLowerCase().includes(searchValue.toLowerCase());
        })
        setCharacters(searchResults);
        setNoResults(searchResults.length==0);
      }else{
        setCharacters(initData);
      }
    }
    const updatePage=(newPage)=>{
      setCurrentPage(newPage);
      getChaaracter(newPage);
    }
    const getChaaracter=async(page)=>{
        try{
            setLoading(true);
            const data=await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
            const response=await data.json();
            console.log(response);
            setCharacters(response.results);
            setInitData(response.results);
            setTotalCharacters(response.info.count);
            setTotalPages(response.info.pages);
        }catch(err){
            console.log(err);
        }finally{
          setLoading(false);
        }
    }
    useEffect(()=>{
        getChaaracter();
    },[])
  return (
    <div>
      <section>
        <Header/>
        <Input type="search" placeholder="type your character..." changeHandler={getSearchCharacters}/>
        {totalCharacters && <p className='m-2'>Total No of Characters : <span className='font-bold'>{totalCharacters}</span></p>}
        {loading?(<Loading/>):noResults?(<Error/>):(<CardList characters={characters}/>)}
        {totalPages && 
        <div className="flex justify-center m-4 space-x-3">
        <Button buttonLabel="Prev" classes={currentPage===1?"bg-gray-500 text-white p-3 rounded-md":"bg-black text-white p-3 rounded-md"} clickHandler={()=>{updatePage(currentPage-1)}} disabled={currentPage===1}></Button>
         <span className='p-3'>Page {currentPage} of {totalPages}</span>
        <Button buttonLabel="Next" classes={currentPage===totalPages?"bg-gray-500 text-white p-3 rounded-md":"bg-black text-white p-3 rounded-md"} clickHandler={()=>{updatePage(currentPage+1)}} disabled={currentPage===totalPages}></Button>
        </div>}
        <Footer></Footer>
      </section>
    </div>
  )
}

export default Home
