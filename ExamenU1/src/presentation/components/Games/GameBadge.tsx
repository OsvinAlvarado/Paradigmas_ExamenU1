interface Props{
    label : string;
    color ?: string;
}

export const GameBadge = ({label, color = "gray"} : Props) => {
    return (
        <div>
            <span className={`inline-block px-2 py-1 text-xs font-semibold text-${color}-800 bg-${color}-200 rounded-full ${color === "gray" ? "border border-gray-300" : "text-white"}`}>
                {label}
                {color === "gray" && " - Nuevo"} 
            </span>
        </div>
    )
}