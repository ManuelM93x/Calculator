import { useState } from "react";
import './App.css'

const isOperator = /[+\-*/]/;
const endsWithOperator = /[+\-*/]$/;
const endsWithNegativeSign = /[+\-*/]-$/;

function App() {
  const [display, setDisplay] = useState("0");
  const [formula, setFormula] = useState("");
  const [prevFormula, setPrevFormula] = useState("0");
  const [evaluated, setEvaluated] = useState(false);

  const handleNumber = (val) => {
    if (evaluated) {
      setDisplay(val);
      setFormula(val === "0" ? "" : val);
      setEvaluated(false);
      return;
    }
    if (display === "0" || isOperator.test(display)) {
      setDisplay(val === "0" && display === "0" ? "0" : val);
    } else {
      setDisplay(display + val);
    }
    setFormula((prev) => {
      if (display === "0" && val === "0") return prev === "" ? "0" : prev;
      if (/([^.0-9]0|^0)$/.test(prev)) return prev.slice(0, -1) + val;
      return prev + val;
    });
  };

  const handleOperator = (op) => {
    if (evaluated) {
      setFormula(prevFormula + op);
      setDisplay(op);
      setEvaluated(false);
      return;
    }
    if (endsWithOperator.test(formula)) {
      if (endsWithNegativeSign.test(formula)) {
        if (op !== "-") {
          setFormula(prevFormula + op);
          setDisplay(op);
        }
      } else {
        setFormula((endsWithNegativeSign.test(formula + op) ? formula : prevFormula) + op);
        setDisplay(op);
      }
    } else {
      setPrevFormula(formula);
      setFormula(formula + op);
      setDisplay(op);
    }
  };

  const handleDecimal = () => {
    if (evaluated) {
      setDisplay("0.");
      setFormula("0.");
      setEvaluated(false);
      return;
    }
    if (display.includes(".")) return;
    if (endsWithOperator.test(formula) || (display === "0" && formula === "")) {
      setDisplay("0.");
      setFormula(formula + "0.");
    } else {
      setDisplay(display + ".");
      setFormula(formula + ".");
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setFormula("");
    setPrevFormula("0");
    setEvaluated(false);
  };

  const handleDelete = () => {
    setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
    setFormula((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    let expression = formula;
    while (endsWithOperator.test(expression)) {
      expression = expression.slice(0, -1);
    }
    try {
      const answer = Math.round(1e12 * eval(expression)) / 1e12;
      setDisplay(answer.toString());
      setFormula(expression);
      setPrevFormula(answer.toString());
      setEvaluated(true);
    } catch (error) {
      setDisplay("Error");
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <div className="display" id="display">{display}</div>

        <div className="buttons">
          <button className="del" onClick={handleDelete}>DEL</button>
          <button className="C" id="clear" onClick={handleClear}>C</button>
          <button className="percent" onClick={() => handleNumber("%")}>%</button>
          <button className="op" id="divide" onClick={() => handleOperator("/")}>÷</button>

          <button className="button1to9" id="seven" onClick={() => handleNumber("7")}>7</button>
          <button className="button1to9" id="eight" onClick={() => handleNumber("8")}>8</button>
          <button className="button1to9" id="nine" onClick={() => handleNumber("9")}>9</button>
          <button className="op" id="multiply" onClick={() => handleOperator("*")}>X</button>

          <button className="button1to9" id="four" onClick={() => handleNumber("4")}>4</button>
          <button className="button1to9" id="five" onClick={() => handleNumber("5")}>5</button>
          <button className="button1to9" id="six" onClick={() => handleNumber("6")}>6</button>
          <button className="op" id="subtract" onClick={() => handleOperator("-")}>-</button>

          <button className="button1to9" id="one" onClick={() => handleNumber("1")}>1</button>
          <button className="button1to9" id="two" onClick={() => handleNumber("2")}>2</button>
          <button className="button1to9" id="three" onClick={() => handleNumber("3")}>3</button>
          <button className="op" id="add" onClick={() => handleOperator("+")}>+</button>

          <button className="zerobtn" id="zero" onClick={() => handleNumber("0")}>0</button>
          <button className="button1to9" id="decimal" onClick={handleDecimal}>.</button>
          <button className="op" id="equals" onClick={handleCalculate}>=</button>
        </div>
      </div>
    </div>
  )
}

export default App