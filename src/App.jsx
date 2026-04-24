import { NoteAPI } from "api/noteAPI";
import Header from "components/Header/Header";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { setNoteList } from "store/note/noteSlice";

export function App() {

  const dispatch= useDispatch();


  const getAllNotes = async () => {
    const allNotes = await NoteAPI.getAllNotes();
    dispatch(setNoteList(allNotes));
  };

  useEffect(() => {
    document.title = "yann";
    getAllNotes();
  }, []);

  return (
    <div className="container-fluid">
      <div>
        <Header />
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
