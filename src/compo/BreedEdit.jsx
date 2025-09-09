import { useState } from "react";

export default function BreedEdit({ breed, onSubmit }) {
  const [name, setName] = useState(breed.name);

  const onHandleSubmit = (event) => {
    event.preventDefault();
    onSubmit(breed.id, name);
  };

  const changeHandle = (event) => {
    setName(event.target.value);
  };

  return (
    <form
      onSubmit={onHandleSubmit}
      className="fixed top-0 w-full bg-emerald-950 shadow-md p-4 border-b-2 border-white flex justify-center items-center gap-4 z-50"
    >
      <input
        type="text"
        onChange={changeHandle}
        value={name}
        placeholder="Enter new breed"
        className="p-2 rounded border-2 border-white text-white"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-white text-emerald-950 rounded font-bold hover:bg-emerald-100"
      >
        Save
      </button>
    </form>
  );
}
