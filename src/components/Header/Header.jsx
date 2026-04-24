import { Logo } from "components/logo";
import React from "react";
import style from "./style.module.css";
import logo from "assets/images/logo192.png";
import ButtonPrimary from "components/ButtonPrimary/ButtonPrimary";
import { useNavigate } from "react-router-dom";

export default function Header(props) {
  //Hook useNavigate pour la navigation programmatique
  const navigate = useNavigate();

  function AddNote() {
    // Implementation for adding a new note
    navigate("/note/new");
  }

  return (
    <div className={`row ${style.container}`}>
      <div className="col-xs-12 col-sm-4">
        <Logo
          onClick={() => navigate("/")}
          image={logo}
          title="React"
          subtitle="A JavaScript library"
        />
      </div>
      <div className="col-xs-12 col-sm-8 text-end">
        <ButtonPrimary onClick={AddNote}>Ajouter +</ButtonPrimary>
      </div>
    </div>
  );
}
