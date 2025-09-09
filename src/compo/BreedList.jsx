import BreedShow from './BreedShow.jsx';

export default function BreedList({ breeds, onDelete, onEdit }) {
  const renderedBreeds = breeds.map((breed) => {
    return (
      <BreedShow
        onDelete={onDelete}
        key={breed.id}
        breed={breed}
        onEdit={onEdit}
      />
    );
  });

  return <div className="flex flex-wrap">{renderedBreeds}</div>;
}
