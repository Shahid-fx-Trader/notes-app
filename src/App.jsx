import React, { useState } from "react";
const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task]; // ✅ array copy
    copyTask.push({ title, detail });

    setTask(copyTask);
    setDetail("");
    setTitle("");
  };

  const deleteNote = (idx) => {
    const updatedTask = task.filter((_, i) => i !== idx);
    setTask(updatedTask);
  };

  return (
    <div className="bg-black h-screen lg:flex text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 lg:w-1/2 items-start p-10 flex-col"
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>

        <input
          className="px-5 w-full font-medium py-1 border-2 outline-none rounded"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          className="px-5 w-full h-32 font-medium py-2 border-2 outline-none rounded"
          placeholder="Write Detail"
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
        ></textarea>

        <button
          type="submit"
          className="bg-white w-full font-medium text-black px-5 py-2 rounded active:scale-95 active:bg-green-500"
        >
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-3 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="relative flex justify-between flex-col items-start pt-9 pb-4 h-52 w-40 rounded-xl text-black bg-cover bg-[url('https://imgs.search.brave.com/b9nc5BMwJ963hopkarex8iyCPZDL5oVweOdhvT2icjI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/NTg0LzQ2Mi9zbWFs/bC9ibGFuay1zcGFj/ZS13aGl0ZS1zdGlj/a3ktbm90ZS1wbmcu/cG5n')]"
              >
                <div>
                  <h3 className="leading-tight px-3 py-2 font-bold text-xl">
                    {elem.title}
                  </h3>
                  <h3 className=" leading-tight px-3 font-medium text-gray-500">
                    {elem.detail}
                  </h3>
                </div>
                <button
                  onClick={() => deleteNote(idx)}
                  className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-sm font-bold text-white rounded"
                >
                  DELETE
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
