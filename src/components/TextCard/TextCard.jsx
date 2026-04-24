import React from "react";
import style from "./style.module.css";
import { Trash as BinIcon } from "react-bootstrap-icons";

export default function TextCard(props) {
  function onClickBin_(e) {
    props.onClickBin();
    e.stopPropagation();
  }

  const [isCardHovered, setIsCardHovered] = React.useState(false);
  const [isBinHovered, setIsBinHovered] = React.useState(false);
  return (
    <div
      className={`card row ${style.container}`}
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
      style={{ borderColor: isCardHovered ? "rgb(18, 10, 235)" : "#b8b8b8" }}
      onClick={props.onClickCard}
    >
      <div className="card-body">
        <div className={style.titlerow}>
          <h5 className="card-title">{props.title}</h5>
          <BinIcon
            size={20}
            onMouseEnter={() => setIsBinHovered(true)}
            onMouseLeave={() => setIsBinHovered(false)}
            style={{ color: isBinHovered ? "#079c34" : "#b8b8b8" }}
            onClick={onClickBin_}
          />
        </div>

        <h6 className="card-subtitle m-2 text-muted">{props.createAt}</h6>
        <p className={`card-text ${style.cardtext}`}>{props.content}</p>
      </div>
    </div>
  );
}
