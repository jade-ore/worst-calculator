import Wrapper from "./Components/wrapper";
import NumberDisplay from "./Components/number_display";
import ButtonContainer from "./Components/button_container";
import { useState } from "react";
import './index.css'

function App() {

    const [screen_text, set_screen_text] = useState("")
    const [last_character, set_last_character] = useState("")
    
    const signs = "+-*/"

    const on_clear_click = () => {
        set_screen_text("")
    }

    const eval_two_numbers = (op, n1, n2) => {
        // credits to uhm.. numbers? 
        switch (op) { 
            case '+':
                return n1 + n2
            case '-':
                return n1 - n2
            case '*':
                return n1 * n2
            case '/':
                return n1 / n2
        }
    }

    const eval_rpn = (numbers) => {
        // credits to the whole country of dnalop (reverse poland)
        const numbers_stack = []
        for (const token of numbers) { 
            
            if (signs.includes(token)) { // is a operation
                let operator2 = numbers_stack.shift();
                let operator1 = numbers_stack.shift();
                numbers_stack.push(eval_two_numbers(token, operator1, operator2))            
            } else { // its a number
                numbers_stack.unshift(token)
            }
        }
        console.log(numbers_stack)
        if (numbers_stack.length === 1 && Number.isFinite(numbers_stack[0])) {
            return numbers_stack[0];
        } else {
            return "error"
        }
    }

    const parse_equation = (text) => {
        // implement shunting yard algorithm (credits to mr dijkstra)
        const return_array = []
        const operator_stack = []
        const operator_precedence = {
            '+': 1,
            '-': 1,
            '*': 2,
            '/': 2,
            undefined: 0
        }

        console.log("\n\n")

        let last_symbol
        let is_negative = false;
        let has_decimal_part = false;
        let decimal_points = 0;
        for (const letter of text) {

            if (letter == '.') {
                has_decimal_part = true
                continue
            }

            if (Number.isFinite(Number(letter))) { // is number

                if (return_array.length == 0 && last_symbol == '-') {
                    is_negative = true
                }
                
                if (has_decimal_part) {
                    decimal_points += 1
                }

                if (Number.isFinite(Number(last_symbol))) {
                    let n = return_array.pop()
                    return_array.push((n * 10) + Number(letter))
                } else {
                    return_array.push(Number(letter))
                }

            }

            if (signs.includes(letter)) { // is operator
                // operator implies number has ended
                if (is_negative) {
                    let n = return_array.pop()
                    return_array.push(n * -1)
                    is_negative = false
                    operator_stack.shift()
                } 

                if (has_decimal_part) {
                    let n = return_array.pop()
                    return_array.push(n / Math.pow(10, decimal_points))
                    has_decimal_part = false
                    decimal_points = 0
                }
                
                if (operator_precedence[letter] > operator_precedence[operator_stack.at(-1)])  {
                    operator_stack.unshift(letter)
                } else {
                    return_array.push(operator_stack.shift())
                    operator_stack.unshift(letter)
                }
            }
            console.log(return_array)
            last_symbol = letter
        }
        for (const operator of operator_stack) {
            return_array.push(operator)
        }
        return return_array
    }

    const on_equal_click = () => {
        let arr = parse_equation(screen_text)
        set_screen_text(eval_rpn(arr))
    }

    

    const on_button_click = (text) => {
        // logical opposite of (last character is operator && current character is operator/point)
        if (!signs.includes(last_character) || (!signs.includes(`${text}`))){
            set_screen_text(`${screen_text}${text}`)
            set_last_character(`${text}`)
        }
    }

    return(
        <>
        <h1 className="title">Worst Calculator Ever</h1>
            <Wrapper>
                <NumberDisplay text={screen_text}></NumberDisplay> 
                <ButtonContainer on_clear_click={on_clear_click}
                on_equal_click={on_equal_click}
                on_button_click={on_button_click}
                ></ButtonContainer>
            </Wrapper>

        </>
    );
}

export default App;