import { useState } from "react";
import BreedEdit from "./BreedEdit";

export default function BreedShow({ breed, onDelete, onEdit }) {
  const [showEdit, setShowEdit] = useState(false);

  const handleSubmit = (id, newName) => {
    onEdit(id, newName);
    setShowEdit(false);
  };

  const clickDeleteHandle = () => {
    onDelete(breed.id);
  };

  const clickEditHandle = () => {
    setShowEdit(!showEdit);
  };

  return (
    <div className="relative rounded-lg mx-4 my-4 p-4 bg-emerald-950 border-2 border-white w-[250px] min-h-[150px] flex flex-col justify-start gap-2 text-white shadow-md">
      {/* Edit Button */}
      <button
        onClick={clickEditHandle}
        className="absolute top-1 right-10 text-yellow-400 font-bold text-lg hover:text-yellow-300"
      >
        Edit
      </button>

      {/* Delete Button */}
      <button
        onClick={clickDeleteHandle}
        className="absolute top-1 right-2 text-red-500 font-bold text-xl hover:text-red-400"
      >
        &times;
      </button>

      {/* Content */}
      <div className="text-lg font-medium mb-2">Breed Name</div>

      {showEdit ? (
        <BreedEdit breed={breed} onSubmit={handleSubmit} />
      ) : (
        <h3 className="text-lg font-semibold">{breed.name}</h3>
      )}
    </div>
  );
}
