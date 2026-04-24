import React from "react";
import style from "./style.module.css";
import TextCard from "components/TextCard/TextCard";
import NoteList from "NoteList/NoteList";

export default function NoteBrowser(props) {
  return (
    <div className={style.noteBrowser}>
      <h1>Note Browser {props.id}</h1>
      <NoteList />
    </div>
  );
}
