import React from 'react'

export default function SearchResult({loading, error, searchResultData}) {
    if(loading) return  <div className="rotate"></div>
    if(error) return <p className="errorText"> { error } </p>
    if(!searchResultData) return null;

    function playAudio(){
        const src = searchResultData.phonetic.audio
        if(!src) return;
        const audio = new Audio();
        audio.src = src;
        audio.play();
    }
  return (
    <div className="word-details active">
                <div className="word-info">
                    <div className="word-name">
                        <h2 id="word-text">{searchResultData.word}</h2>
                        <p className="ppp">Meaning: </p>
                        <p>
                            <span id="type-txt">{searchResultData.speechPart}</span>
                            <span id="phonetic-txt"> {searchResultData.phonetic.text} </span>
                        </p>
                    </div>
                    <button type="submit" id="sound-btn"  onClick={playAudio}>
                        <i className="ri-volume-up-fill"></i>
                    </button>
                </div>
                <p className="definition" id="definition-txt">{searchResultData.definition}</p>

                <div className="blockquote" id="example-elem" style={{display: 'block'}}>
                    <h3>Examples</h3>
                    <p>{searchResultData.example}</p>
                </div>

                <div className="blockquote" id="synonym-elem" style={{ display: 'block'}}>
                    <h3>Synonyms</h3>
                    <p> {searchResultData.synonyms }</p>
                </div>

                  <div className="blockquote" id="antonym-elem" style={{ display: 'none'}}>
                    <h3>Antonyms</h3>
                    <p>{searchResultData.antonyms}</p>
                </div>
            </div>
  )
}
