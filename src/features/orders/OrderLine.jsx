function OrderLine({line, dish, dispatchLine}) {
    return (
        <div>
            <span>{dish.nom} - {dish.prix} DH</span>

            <button onClick={() => dispatchLine({type: "decrease", dishId: line.dishId})}>-</button>
            <span>{line.qte}</span>
            <button onClick={() => dispatchLine({type: "increase", dishId: line.dishId})}>+</button>

            <input 
                placeholder="Remark"
                value={line.remarque}
                onChange={(e) => dispatchLine({ type: "remark", dishId: line.dishId, remarque: e.target.value})} 
            />

            <button onClick={() => dispatchLine({type: "remove", dishId: line.dishId})}>
                Remove
            </button>
        </div>
    )
}

export default OrderLine;