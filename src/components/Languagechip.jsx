import React from "react";
import languages from "../languages"
import clsx from 'clsx';

export default function Languagechip(props){
return(
    <span className= {props.isLost?"chips disabled" : "chips"} style={{backgroundColor:props.backgroundColor, color:props.color }}>{props.name}</span>

)
}