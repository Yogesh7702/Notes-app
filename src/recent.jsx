import React from "react";
import "../styles/recent.css";

const Recent = (props) => {
  return (
    <div id="recent" className="h-screen w-full flex gap-10 flex-wrap p-4">
      {props.task.map((item, index) => {
        return (
          <div
          id="it"
            key={index}
            className="h-52 w-40  rounded-2xl bg-white text-black p-4 shadow-lg shadow-black/10 
transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:-translate-y-1"
          >
            <h1 className="leading-tight text-xl font-bold">{item.title}</h1>

            <div className="text-sm text-gray-700 font-medium ">
              <p>{item.details}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Recent;
