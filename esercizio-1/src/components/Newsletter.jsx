import { useState } from "react"

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [active, setActive] = useState(false)

    function saveEmail(event) {
        event.preventDefault();
        setActive(true)

    }
    return (
        <>
            {!active &&
                <form onSubmit={saveEmail}>
                    <label htmlFor="email">Email</label>
                    <input type="email"
                        id="email"
                        name="email"
                        disabled={active}
                        value={email}
                        onChange={event => setEmail(event.target.value)} />
                    <button type="submit">Invia</button>
                </form>
            }

            {active && <div className="alert alert-success">Benvenuto!</div>}

        </>
    )
}