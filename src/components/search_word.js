import React, { useState, useEffect } from 'react'


export default function SearchWord({updateWordToSearch = null}) {
    const [word_to_search, setWordToSearch] = useState('');
    const [errorMessage, setErrorMessage] = useState(null);
    function handleKeywordChange(event) {
        setWordToSearch(event.target.value);
    }

    function processSearch(event) {
        event.preventDefault();
        // Add search processing logic here
        if (word_to_search.trim() === '' || word_to_search.length < 1) {
            setErrorMessage('Please enter a valid word to search.');
        }else{
            setErrorMessage(null);
            if(updateWordToSearch){
                updateWordToSearch(word_to_search.trim());
            }
        }
    }

   
  return (
    <>
        <form className="search-box" id="search-box">
            <input type="text" name="search-input" id="search-input" placeholder="Search a word" value={word_to_search} onChange={handleKeywordChange}/>
            <button type="submit" onClick={processSearch}>
                <i className="ri-search-line"></i>
            </button>
        </form>
        <p className="errorText"> { errorMessage } </p>
    </>
  )
}
