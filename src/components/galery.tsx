
import type { Path } from "../types";
import Photo from "./photo";
interface PathProps{
    array: Path[];
}

export default function galery({array}: PathProps){
    return(
        <div className="gallery-container">
           {array.map(p => (
          <Photo path= {p} />
        ))}
        </div>
    );

}