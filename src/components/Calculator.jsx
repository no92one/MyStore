import { useEffect, useState } from "react"

export default function App() {
  const [tal1, setTal1] = useState(0)
  const [tal2, setTal2] = useState(0)
  const [result, setResult] = useState(tal1 + tal2)

  useEffect(() => {
    setResult(tal1 + tal2)
  }, [tal1, tal2])

  return <>
    <h1>Welcome to MyStore!</h1>
    <input
      type="number"
      defaultValue={tal1}
      onChange={element => setTal1(Number(element.target.value))}
    />
    <input
      type="number"
      defaultValue={tal2}
      onChange={element => setTal2(Number(element.target.value))}
    />

    <p>{tal1} + {tal2} = {result}</p>
  </>
}
