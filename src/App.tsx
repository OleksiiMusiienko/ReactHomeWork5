import { useState } from 'react'
import Galery from "./components/galery";
import Desc from "./components/description"
import type { Description } from "./types.ts"
import type { Path } from "./types.ts"
import './App.css'

function App() {
  const [data] = useState<Description>(
    { name: "Бельгийская овчарка", country: "Бельгия", height: "60-66 см", weight: "20-30 кг", year: 1891 }

  );
  const [pathPhoto]= useState<Path[]>(
    [{ path: "src/assets/1.jpg" },
    { path: "src/assets/2.jpg" },
    { path: "src/assets/3.jpg" },
    { path: "src/assets/4.jpg" },
    { path: "src/assets/5.jpg" },
    { path: "src/assets/6.jpg" },]
  )

  return (
    <div>
      <Galery array = {pathPhoto}/>
      <Desc data={data} />
    </div>
  )
}

export default App
