function DogBreedCard({
    name,
    description,
    life,
    maleWeight,
    femaleWeight,
    hypoallergenic,
}) {
    // SVG for a dog paw
    const Paw = () => (
        <svg
            className="inline-block w-5 h-5 text-[#bfa181] mx-1"
            fill="currentColor"
            viewBox="0 0 20 20"
        >
            <circle cx="6" cy="6" r="2" />
            <circle cx="14" cy="6" r="2" />
            <circle cx="7" cy="13" r="2.5" />
            <circle cx="13" cy="13" r="2.5" />
            <ellipse cx="10" cy="17" rx="2.5" ry="1.5" />
        </svg>
    );

    return (
        <div className="bg-[#f8f5f1] rounded-xl shadow p-5 m-3 w-full max-w-xs border border-[#e6d3b3] flex flex-col items-start relative cursor-pointer hover:shadow-lg transition-shadow hover:scale-[102%] duration-300 transition-transform">  
            <h2 className="text-xl font-bold mb-2 text-[#7c5c2b] flex items-center">
                {name} <Paw />
            </h2>
            <p className="mb-1 text-[#7c5c2b]">
                <span className="font-semibold">Description:</span>{" "}
                {description || "N/A"}
            </p>
            <p className="mb-1 text-[#7c5c2b]">
                <span className="font-semibold">Lifespan:</span>{" "}
                {life ? `${life.min} - ${life.max} years` : "N/A"}
            </p>
            <p className="mb-1 text-[#7c5c2b]">
                <span className="font-semibold">Male Weight:</span>{" "}
                {maleWeight
                    ? `${maleWeight.min} - ${maleWeight.max} kg`
                    : "N/A"}
            </p>
            <p className="mb-1 text-[#7c5c2b]">
                <span className="font-semibold">Female Weight:</span>{" "}
                {femaleWeight
                    ? `${femaleWeight.min} - ${femaleWeight.max} kg`
                    : "N/A"}
            </p>
            <p className="mb-1 text-[#7c5c2b]">
                <span className="font-semibold">Hypoallergenic:</span>{" "}
                {hypoallergenic ? "Yes" : "No"}
            </p>
            <div className="mt-3 flex justify-center w-full">
                <Paw />
            </div>
        </div>
    );
}

export default DogBreedCard;
