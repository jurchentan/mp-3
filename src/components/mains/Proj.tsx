import {useState} from "react";

export default function Proj() {
    const [input1, setInput1] = useState("");
    const [input2, setInput2] = useState("");
    const [output, setOutput] = useState(0);
    {/* REFER TO GITHUB NOTES BEFORE FINAL*/}
    function calculate(button: string) {
        const a = Number(input1);
        const b = Number(input2);
        if (button == "+") setOutput(a+b);
        if (button == "-") setOutput(a-b);
        if (button == "*") setOutput(a*b);
        if (button == "/") setOutput(a/b);
        if (button == "^") {
            let ans = 1
            for(let i = 0; i < b; i = i + 1){
                ans = ans * a;
            }
            setOutput(ans);
        }


    }
    function doClr() {
        setInput1("");
        setInput2("");
        setOutput(0);
    }
    return (
        <main>
            <h3>Projects</h3><br/>
            <ul>
                <li>ASJ Trading - Quantitative Strategy Evaluator and Autonomous Trading Program (2023-24)</li>
                <li>Sentimeter - Sentiment Analysis tool for minority languages lacking written culture (2024)</li>
                <li>Barnsley FC Chinese Twitter (2024-25)</li>
                <li>MAGK Excel - Workflow Automation for Equity Research Workflows (2025)</li>
                <li>Calculator Project - See below</li>
            </ul>
            <br/>

            <h3>Calculator Project</h3>
            <div id="calculator">
                <p>Enter numbers below and select a function!</p>

                <label htmlFor="first">First Number:</label>
                <input
                    id="first"
                    type="text"
                    value={input1}
                    onChange={(e) => setInput1(e.target.value)}
                />

                <br/>

                <label htmlFor="second">Second Number:</label>
                <input
                    id="second"
                    type="text"
                    value={input2}
                    onChange={(e) => setInput2(e.target.value)}
                />

                <br/>

                <br/>
                    <button onClick={() => calculate("+")}>+</button>
                    <button onClick={() => calculate("-")}>-</button>
                    <button onClick={() => calculate("*")}>*</button>
                    <button onClick={() => calculate("/")}>/</button>
                    <button onClick={() => calculate("^")}>^</button>
                    <button onClick={() => doClr()}>CLR</button>

                <h4 id="output" style={{color: output < 0 ? "red" : "black"}}>Result: {output}</h4>
            </div>

        </main>
    )
}
