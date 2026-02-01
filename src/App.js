/* eslint-disable default-case */
/* eslint-disable no-unused-vars */
/* eslint-disable no-lone-blocks */
import React from "react";
import './App.css';

class App extends React.Component {
  defaultState = {
    operation: {
      text: "",
      numbers: [],
      operators: [],
      doPush: false,
      lastNumberIsDecimal: false
    },
  }

  constructor() {
    super();
    this.state        = this.defaultState;
    this.handleClear  = this.handleClear.bind(this);
    this.handleTyping = this.handleTyping.bind(this);
    this.handleEquals = this.handleEquals.bind(this);
  }

  handleClear() {
    this.setState(this.defaultState);
  }

  isOperator(character) {
    return ["+", "-", "*", "/"].includes(character);
  }

  handleTyping(inputCharacter) {
    this.setState((oldState) => {
      var { text, numbers, operators, doPush, lastNumberIsDecimal } = oldState.operation;
      numbers = [...numbers];
      operators = [...operators];
      if (this.isOperator(inputCharacter)) {
        operators.push(inputCharacter);
        lastNumberIsDecimal = false;
        doPush = true;
      } else {
        if(inputCharacter === ".") {
          if(lastNumberIsDecimal) {
            inputCharacter = "";
          }
          lastNumberIsDecimal = true;
        }
        if (doPush || numbers.length === 0) {
          numbers.push(inputCharacter);
          doPush = false;
        } else {
          numbers[numbers.length - 1] += inputCharacter;
        }
      }
      return {
        operation: {
          text: text += inputCharacter,
          numbers: numbers,
          operators: operators,
          doPush: doPush,
          lastNumberIsDecimal: lastNumberIsDecimal
        }
      };
    });
  }


  handleEquals() {
    var numbers   = this.state.operation.numbers;
    var operators = this.state.operation.operators;

    console.log(numbers, operators);

    numbers = [...numbers];
    operators = [...operators];
    let result = parseFloat(numbers[0]);
    operators.forEach((operator, index) => {
      switch(operator) {
        case "+": result += parseFloat(numbers[index + 1]); break; 
        case "-": result -= parseFloat(numbers[index + 1]); break; 
        case "/": result /= parseFloat(numbers[index + 1]); break; 
        case "*": result *= parseFloat(numbers[index + 1]); break; 
      }
    })
    this.setState((oldState) => {
      return {
        operation: {
          text: result,
          numbers: oldState.operation.numbers,
          operators: oldState.operation.operators,
          doPush: oldState.operation.doPush
        }
      }
    })
  }

  render() {
    const { text } = this.state.operation;
    return (
      <div id="calculator" className="border border-black border-2">
        <div id="display">{ text }</div>
        <div id="buttons">
          <button id="clear"    onClick={ this.handleClear }>AC</button>
          <button id="divide"   onClick={() => this.handleTyping("/")}>/</button>
          <button id="multiply" onClick={() => this.handleTyping("*")}>*</button>
          <button id="seven"    onClick={() => this.handleTyping("7")}>7</button>
          <button id="eight"    onClick={() => this.handleTyping("8")}>8</button>
          <button id="nine"     onClick={() => this.handleTyping("9")}>9</button>
          <button id="subtract" onClick={() => this.handleTyping("-")}>-</button>
          <button id="four"     onClick={() => this.handleTyping("4")}>4</button>
          <button id="five"     onClick={() => this.handleTyping("5")}>5</button> 
          <button id="six"      onClick={() => this.handleTyping("6")}>6</button>
          <button id="add"      onClick={() => this.handleTyping("+")}>+</button>
          <button id="one"      onClick={() => this.handleTyping("1")}>1</button>
          <button id="two"      onClick={() => this.handleTyping("2")}>2</button>
          <button id="three"    onClick={() => this.handleTyping("3")}>3</button>
          <button id="equals" onClick={() => this.handleEquals()}>=</button>
          <button id="decimal"  onClick={() => this.handleTyping(".")}>.</button>
          <button id="zero"     onClick={() => this.handleTyping("0")}>0</button>
        </div>
      </div>
    );
  }
}

export default App;