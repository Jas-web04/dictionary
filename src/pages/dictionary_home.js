import React, {useState, useEffect, use } from 'react'
import Navbar from '../components/navbar.js'
import SearchWord from '../components/search_word.js'
import SearchResult from '../components/search_result.js'
export default function DictionaryHome() {
    const [word, setWord] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchResultData, setSearchResultData] = useState(null);

    useEffect( () => { 
        async function fetchWordDetails(){
            if(!word) return;
            setLoading(true);
            setError(null);
            setSearchResultData(null); 
            
            try {
              const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
              if (!res.ok) throw new Error("Word not found");
              const data = await res.json();
              const wordData = data[0];
              const phonetics = wordData.phonetics || [];
              let phoneticTxt = "", phoneticAudio = "";

              for (const phonetic of phonetics) {
                  if (phonetic.text && !phoneticTxt) phoneticTxt = phonetic.text;
                  if (phonetic.audio && !phoneticAudio) phoneticAudio = phonetic.audio;
                  if (phoneticTxt && phoneticAudio) break;
              }

              const meaning = wordData.meanings[0];
              setSearchResultData( {
                  word: wordData.word.toLowerCase(),
                  phonetic: {
                      text: phoneticTxt,
                      audio: phoneticAudio
                  },
                  speechPart: meaning.partOfSpeech,
                  definition: meaning.definitions[0].definition,
                  synonyms: meaning.synonyms || [],
                  antonyms: meaning.antonyms || [],
                  example: meaning.definitions[0].example || ""
              })
              setError(null);

            } catch (error) {
              setError(error.message);
              setSearchResultData(null);
            }finally {
              setLoading(false);
            }

        }
        fetchWordDetails();
    }, [word]);

  return ( 
    <div>
      
        <main>
        <div className="container">
            <h1>Dictionary</h1>
            
            <SearchWord  updateWordToSearch={setWord} />

            <SearchResult loading={loading} error={error} searchResultData={searchResultData} />
           
        </div>
    </main>
    </div>


  )
}
