import Wrapper from "./Components/wrapper";
import NumberDisplay from "./Components/number_display";
import ButtonContainer from "./Components/button_container";
import { useState } from "react";

function App() {

    const [screen_text, set_screen_text] = useState("")
    const [last_character, set_last_character] = useState("")
    
    const signs = "+-*/"

    const on_clear_click = () => {
        set_screen_text("")
    }

    const eval_rpn = (numbers) => {
        // credits to the whole country of poland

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
        for (const letter of text) {
            if (Number.isFinite(Number(letter))) {
                if (Number.isFinite(Number(last_symbol))) {
                    let n = return_array.pop()
                    return_array.push((n * 10) + Number(letter))
                } else {
                return_array.push(Number(letter))
                }
            }

            if (signs.includes(letter)) {
                if (operator_precedence[letter] > operator_precedence[operator_stack.at(-1)])  {
                    operator_stack.unshift(letter)
                } else {
                    return_array.push(operator_stack.shift())
                    operator_stack.unshift(letter)
                }
            }
            console.log(return_array)
            console.log(operator_stack)
            last_symbol = letter
        }
        for (const operator of operator_stack) {
            return_array.push(operator)
        }

        return return_array
    }

    const on_equal_click = () => {
        
        console.log(parse_equation(screen_text))
    }

    

    const on_button_click = (text) => {
        if (!signs.includes(last_character) || !signs.includes(`${text}`)){
            set_screen_text(`${screen_text}${text}`)
            set_last_character(`${text}`)
        }
    }

    return(
        <>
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