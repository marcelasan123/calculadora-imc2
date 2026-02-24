import {useState} from "react";
import Input from "./components/Input";
import "./App.css";



export default function App() {

    const [imc, setImc] = useState();
    const [peso, setPeso] = useState(0);
    const [altura, setAltura] = useState(0);


    function alterarPeso(e){
        setPeso(e.target.value);
    }
    function alterarAltura(e){
        setAltura(e.target.value);
    }
    function calcularImc(){
        setImc(peso / (altura * altura))

    }

    return (
        <>


            <Input
                titulo="Peso"
                placeholder="Digite seu peso"
                valor={peso}
                acao={alterarPeso}
                tipo="number"
            />
            <Input
                titulo="Altura"
                placeholder="Digite sua altura"
                valor={altura}
                acao={alterarAltura}
                tipo="number"
            />
            <button onClick={calcularImc}>Calcular IMC</button>

            {imc > 0 && <p>Seu IMC é {imc}</p>}
            {(imc > 0 && imc < 18.5) && <p>Abaixo do peso</p>}
            {(imc >= 18.5 && imc <= 24.9) && <p>Peso normal</p>}
            {(imc >= 30 && imc <= 39.9) && <p>Acima do peso</p>}
        </>
    );
}
