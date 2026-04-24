import React from "react";
import Style from "./style.module.css";

export default function ButtonPrimary(props) {
  return (
    <button
      onClick={props.onClick}
      type="button"
      className={`btn btn-primary ${Style.button}`}
    >
      {props.children}
    </button>
  );
}
