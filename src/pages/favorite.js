import React from 'react'

const WORDS_FAVORITED = [
    'example',
    'test',
    'react',
    'dictionary',
    'favorite' 
]
export default function Favorite() {
  return (
    <div>
        <main>
                        <div className="container">
                             Favorite
                        </div>

                       
                    </main>
           {
                            WORDS_FAVORITED.map((word,index) =>{
                            return <p key={index}>{word}</p>
                          })
                        }
    </div>
  )
}
