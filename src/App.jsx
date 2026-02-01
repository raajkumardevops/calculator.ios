import { useEffect, useState } from "react";
import "./calculator.css";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [activeOp, setActiveOp] = useState(null);

  const appendNumber = (num) => {
    setDisplay(display === "0" ? num : display + num);
  };

  const appendDot = () => {
    if (!display.includes(".")) setDisplay(display + ".");
  };

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setActiveOp(null);
  };

  const deleteLast = () => {
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  };

  const toggleSign = () => {
    setDisplay((parseFloat(display) * -1).toString());
  };

  const percent = () => {
    setDisplay((parseFloat(display) / 100).toString());
  };

  const chooseOperator = (op) => {
    if (previous !== null) calculate();
    setPrevious(display);
    setDisplay("0");
    setOperator(op);
    setActiveOp(op);
  };

  const calculate = () => {
    if (!operator || previous === null) return;

    const a = parseFloat(previous);
    const b = parseFloat(display);
    let result;

    switch (operator) {
      case "+": result = a + b; break;
      case "-": result = a - b; break;
      case "*": result = a * b; break;
      case "/": result = b === 0 ? "Error" : a / b; break;
      default: return;
    }

    setDisplay(result.toString());
    setPrevious(null);
    setOperator(null);
    setActiveOp(null);
  };

  /* 🔑 Keyboard support */
  useEffect(() => {
    const handleKey = (e) => {
      if (!isNaN(e.key)) appendNumber(e.key);
      if (e.key === ".") appendDot();
      if (["+", "-", "*", "/"].includes(e.key)) chooseOperator(e.key);
      if (e.key === "Enter" || e.key === "=") calculate();
      if (e.key === "Backspace") deleteLast();
      if (e.key === "Escape") clear();
      if (e.key === "%") percent();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [display, operator, previous]);

  const isClear = display !== "0";

  return (
    <div className="calculator">
      <div className="display">{display}</div>

      <div className="buttons">
        <button className="light" onClick={clear}>{isClear ? "C" : "AC"}</button>
        <button className="light" onClick={toggleSign}>±</button>
        <button className="light" onClick={percent}>%</button>
        <button className={`operator ${activeOp === "/" ? "active" : ""}`} onClick={() => chooseOperator("/")}>÷</button>

        {[7,8,9].map(n => <button key={n} className="number" onClick={() => appendNumber(n.toString())}>{n}</button>)}
        <button className={`operator ${activeOp === "*" ? "active" : ""}`} onClick={() => chooseOperator("*")}>×</button>

        {[4,5,6].map(n => <button key={n} className="number" onClick={() => appendNumber(n.toString())}>{n}</button>)}
        <button className={`operator ${activeOp === "-" ? "active" : ""}`} onClick={() => chooseOperator("-")}>−</button>

        {[1,2,3].map(n => <button key={n} className="number" onClick={() => appendNumber(n.toString())}>{n}</button>)}
        <button className={`operator ${activeOp === "+" ? "active" : ""}`} onClick={() => chooseOperator("+")}>+</button>

        <button className="number zero" onClick={() => appendNumber("0")}>0</button>
        <button className="number" onClick={appendDot}>.</button>
        <button className="operator" onClick={calculate}>=</button>
      </div>
    </div>
  );
}
