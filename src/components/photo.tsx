import type { Path } from "../types";

interface PathProps{
    path: Path;
}

export default function Photo({path}: PathProps){
    return(
        <div className="gallery-item">
             <img src={path.path} alt={path.path.slice(-5)}/>
        </div>
       
    );
}