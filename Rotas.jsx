import { BrowserRouter,Routes,Route } from "react-router-dom";
import Maluco from './inicio'
import MULT from './multiplicaçao'
    export default function Rotas(){
        return(
            <BrowserRouter>
            <Routes>
                <Route path="/" element={<Maluco />} />
                <Route path="/Mult" element={<MULT />} />
            </Routes>
            </BrowserRouter>
        )
    }
