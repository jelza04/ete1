import { useState } from "react";

export default function BreedCreate({ onCreate }) {
  const [breed, setBreed] = useState("");

  const formOnSubmit = (event) => {
    event.preventDefault();
    onCreate(breed);
    setBreed(""); 
  };

  const changeHandle = (event) => {
    setBreed(event.target.value);
  };

  return (
    <div className="fixed bottom-0 w-full bg-emerald-950 shadow-md p-4 border-b-2 border-white flex justify-center items-center gap-4">
      <form onSubmit={formOnSubmit}>
        <p className="text-2xl text-white font-mono font-bold">Add a Breed</p>
        <p className="mx-2 p-2 text-white">Breed Name</p>
        <input
          onChange={changeHandle}
          className="border-2 text-white border-white border-solid mx-2 my-2 p-4 rounded-lg"
          value={breed}
          placeholder="Enter breed name"
        />
        <br />
        <button
          type="submit"
          className="font-bold border-2 bg-white text-emerald-950 bg-white border-solid mx-2 my-2 p-4 rounded-lg hover:bg-emerald-600"
        >Add Breed</button>
      </form>
    </div>
  );
}
