import React, { useState, useEffect } from "react";
import Header from "./Header";
import Status from "./Status";
import Languagechip from "./Languagechip";
import languages from "../languages";
import clsx from 'clsx';


function App() {
 const words = ["react", "javascript", "python", "coding", "programming"];

  const getRandomWord = () => {
    return words[Math.floor(Math.random() * words.length)];
  };



  const [word, setWord] = useState(getRandomWord);
  let array = word.toUpperCase().split('')
  const [guessedword, SetGuessed] = useState([]);
  const isWin = array.every(letter=>guessedword.includes(letter))
  
  

  const wrongCount = guessedword.filter((letter)=>!array.includes(letter)).length
  console.log(wrongCount)
  const isLost=wrongCount>=9

  

  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  
  const colorChange = alphabet.toUpperCase().split("").map((alpha) =>{
        const isGuessed = guessedword.includes(alpha);
        const isCorrect = isGuessed && array.includes(alpha);
        const isWrong = isGuessed && !array.includes(alpha);
        const className = clsx({
          correct : isCorrect,
          wrong: isWrong
        })
    return(
      
    isLost ?<button disabled  key={alpha} value={alpha} onClick={saveClick} className={className}>{alpha}</button>:<button  key={alpha} value={alpha} onClick={saveClick} className={className}>{alpha}</button>)})
    

  function saveClick(e) {
    // console.log(e.target.value)
    // console.log(e.target.textContent)
   const click_value = e.target.value;
    SetGuessed((prev) => prev.includes(click_value) ? prev : [...prev, click_value])
  }

  function startGame(){
    setWord(getRandomWord());
    SetGuessed([])
  }


  return (
    <div>
      <Header />
      <Status wrongCount={wrongCount} array={array} guessedword={guessedword}/>

      <div className="container">
   {languages.map((language, index) =>{
    const isLost = wrongCount > index 
    return(
           <Languagechip
            key={index}
            isLost={isLost}
            name={language.name}
            backgroundColor={language.backgroundColor}
            color={language.color} />)})}
      </div>

      <div className="random_word">
        {
          array.map((letter) => { 
            const isGuessed = guessedword.includes(letter);
            const isCorrect = isGuessed && array.includes(letter); 
            const isLost = wrongCount>=9
            return (
           <span className="single_letter" key={letter} style={{color:isLost?"black":"white"}} >{isLost?letter:isCorrect? letter:""}</span>)})}
      </div>


      <div className="keyboard ">
        {colorChange}
          </div>
       
      <div className="button-container">
       {isLost?(<button className="last_button" onClick={startGame}>New Game</button>):isWin?(<button className="last_button" onClick={startGame}>New Game</button>):""}
      </div>
    </div>
  );
}

export default App;
