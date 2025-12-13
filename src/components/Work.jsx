import React from "react";
import Check from "../images/check.png";
import Bin from "../images/bin.png";

const Work = (props) => {
  return (
    <div className="work">
      <div
        className={
          props.task.checked ? "check__box__checked" : "check__box__notChecked"
        }
        onClick={()=>{props.handleUpdateTask(props.task.id)}}
      >
        <img
          className={
            props.task.checked ? "check__checked" : "check__notChecked"
          }
          src={Check}
          alt=""
        />
      </div>
      {props.task.checked ? (
        <p style={{textDecoration:"line-through"}}>{props.task.text}</p>
      ) : (
        <p>{props.task.text}</p>
      )}

      <img
        className="bin"
        onClick={() => {
          props.handleDeleteTask(props.task.id);
        }}
        src={Bin}
        alt=""
      />
    </div>
  );
};

export default Work;
