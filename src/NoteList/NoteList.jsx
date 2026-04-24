import NoteBrowser from "components/pages/NoteBrowser/NoteBrowser";
import React from "react";
import { useSelector } from "react-redux";
import style from "./style.module.css";
import TextCard from "components/TextCard/TextCard";

export default function NoteList() {
  const noteList = useSelector((store) => store.NOTE.noteList);
  return (
    <div className={`row justify-content-center ${style.cardContainer}`}>
      {noteList.map((note) => (
        <div className="" key={note.id}>
          <TextCard
            title={note.title}
            content={note.content}
            subtitle={note.subtitle}
          />
        </div>
      ))}
    </div>
  );
}
