import React, { useEffect, useState } from "react";
import axios from "axios";
import DogBreedCard from "./components/DogBreedCard";

function App() {
    const [breeds, setBreeds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get("https://dogapi.dog/api/v2/breeds")
            .then((res) => {
                setBreeds(res.data.data || []);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to fetch dog breeds.");
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center mt-10">Loading...</div>;
    if (error)
        return <div className="text-center text-red-500 mt-10">{error}</div>;

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <h1 className="text-[40px] font-bold text-center mb-6 text-gray-900">
                Hey Dog Lovers! Explore Your Favorite Breeds Here!
            </h1>
            <div className="flex flex-wrap justify-center">
                {breeds.map((breed) => (
                    <DogBreedCard
                        key={breed.id}
                        name={breed.attributes.name}
                        description={breed.attributes.description}
                        life={breed.attributes.life}
                        maleWeight={breed.attributes.male_weight}
                        femaleWeight={breed.attributes.female_weight}
                        hypoallergenic={breed.attributes.hypoallergenic}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;
