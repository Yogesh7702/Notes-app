import React, { useState } from "react";
import Recent from "./recent";

const App = () => {
  const [title, settitle] = useState("");
  const [details, setdetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({title, details});
    setTask((prev) => [...prev, {title, details}]);


    
  };

  return (
    <div id="main" className="h-screen lg:flex text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 flex-col lg:w-1/2 items-start"
      >



        <h1 className="text-3xl text-black font-bold">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 h-13 py-2 w-full font-medium border-2 border-black outline-none rounded"
          value={title}
          onChange={(e) => {
            settitle(e.target.value)
          }}
        />

        <textarea
          type="text"
          className="px-5 h-38 w-full   flex  border-black items-start py-2 border-2 rounded"
          placeholder="Write Details"
          value={details}
          onChange={(e) => {
            setdetails(e.target.value);
          }}
        />

        <button className="bg-white active:bg-black h-13 w-full border-black font-medium text-black px-5 outline-none py-2 rounded">
          Add Note
        </button>
      </form>

     <div id="notes" className=" border-l-2 lg:w-1/2 h-screen items-start ">
        <h1 className="text-3xl  text-black font-bold">Recent Notes</h1>
      <Recent task = {task} />
      </div>
      
    </div>
  );
};

export default App;
