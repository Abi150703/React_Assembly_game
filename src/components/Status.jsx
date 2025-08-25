import React from "react";

export default function Status(props){
  console.log(props.wrongCount)
  const isWrong = props.wrongCount>=9
  console.log(isWrong)
  const isWin = props.array.every(letter=>props.guessedword.includes(letter))
 
return(
    <>
{isWrong ? (<><div className="statusHide"><h3>You lost!</h3><p>Well Try</p></div></>) : 
isWin?(<><div className="statusShow"><h3>You Win!</h3> <p>Well Done</p></div></>) : ""
}
    </>
)
}

