interface Props {
    tittle : string;
    genre : string;
    price : number;
    available : boolean;
    icion ?: string;
}

export const GameCard = ({tittle, genre, price, available, icion} : Props) => {
    return (
        <div className="bg-gray text-black rounded-lg shadow-md p-4">
            <h2 className="font-bold">{tittle}</h2>
            <p className="text-gray-400">{genre}</p>
            <p>${price.toFixed(2)}</p>
            <p>{available ? "Disponible" : "No Disponible"}</p>
            {icion && <p>{icion}</p>}
        </div>
    )
}