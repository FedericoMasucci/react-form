import { useState } from "react";

export default function Rubrica() {
    const [items, setItems] = useState([])
    const [nome, setNome] = useState("");
    const [cel, setCel] = useState("")



    function savePerson(e) {
        e.preventDefault();
        const newContact = { nomeCognome: nome, cel: cel };
        setItems([...items, newContact])
        setNome("");
        setCel("");
    }

    function deleteContact(index) {
        const newItems = items.filter((item, idx) => idx !== index);
        setItems(newItems);

    }

    return (
        <>
            <div className="container mt-5">
                <h1 className="text-center mb-4">Rubrica</h1>
                <form className="mb-4" onSubmit={savePerson}>
                    <div className="row">
                        <div className="col-md-4">
                            <input type="text"
                                className="form-control"
                                value={nome}
                                onChange={e => setNome(e.target.value)}
                                autoFocus
                                placeholder="Nome e Cognome" />
                        </div>
                        <div className="col-md-4">
                            <input type="tel"
                                className="form-control"
                                value={cel}
                                onChange={e => setCel(e.target.value)}
                                placeholder="Numero di Telefono" />
                        </div>
                        <div className="col-md-4">
                            <button type="submit"
                                className="btn btn-primary w-100">Aggiungi Contatto</button>
                        </div>
                    </div>
                </form>

                <ul className="list-group">
                    {items.map((item, index) => (
                        <li className="list-group-item d-flex justify-content-between align-items-center">
                            {item.nomeCognome + " " + item.cel}
                            <span className="badge bg-danger rounded-pill" style={{ cursor: 'pointer' }} onClick={() => deleteContact(index)}>Elimina</span>
                        </li>

                    ))}
                </ul>
            </div>
        </>
    );

}