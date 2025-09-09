import { useState } from "react";
import BreedCreate from "./compo/BreedCreate";
import BreedList from "./compo/BreedList";

export default function App() {
  const [breeds, setBreeds] = useState([]);
  const editBreedById = (id, newName) => {
    const updatedBreeds = breeds.map((breed) => {
      if (breed.id === id) {
        return { ...breed, name: newName };
      }
      return breed;
    });
    setBreeds(updatedBreeds);
  };

  const deleteBreedById = (id) => {
    const updatedBreeds = breeds.filter((breed) => {
      return breed.id !== id;
    });
    setBreeds(updatedBreeds);
  };

  const breedCreate = (name) => {
    const updatedBreeds = [
      ...breeds,
      { id: Math.round(Math.random() * 9999), name: name },
    ];
    setBreeds(updatedBreeds);
  };

  return (
    <div>
      <BreedList
        breeds={breeds}
        onDelete={deleteBreedById}
        onEdit={editBreedById}
      />
      <BreedCreate onCreate={breedCreate} />
    </div>
  );
}
