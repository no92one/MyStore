import { useEffect, useState } from "react"

export default function Calculator() {
  const [tal1, setTal1] = useState(0)
  const [tal2, setTal2] = useState(0)
  const [result, setResult] = useState(tal1 + tal2)

  useEffect(() => {
    setResult(tal1 + tal2)
  }, [tal1, tal2])

  return <main id="calculator-page">
    <h1>Welcome to MyStore's Calculator!</h1>
    <label>
      Tal 1:
      <input
        type="number"
        value={tal1}
        onChange={element => setTal1(Number(element.target.value))}
      />
    </label>

    <label>
      Tal 2:
      <input
        type="number"
        value={tal2}
        onChange={element => setTal2(Number(element.target.value))}
      />
    </label>

    <p>{tal1} + {tal2} = {result}</p>
  </main>
}
