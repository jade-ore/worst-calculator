import Wrapper from "./Components/wrapper";
import NumberDisplay from "./Components/number_display";
import ButtonContainer from "./Components/button_container";
import { useState } from "react";


function App() {

    const [screen_text, set_screen_text] = useState("")
    const [last_character, set_last_character] = useState("")

    const on_clear_click = () => {
        console.log("clicky mix :3")
    }

    const on_equal_click = () => {
        console.log("clicky equal :3")
    }

    const signs = "+-*/"

    const on_button_click = (text) => {
        console.log(!signs.includes(last_character))
        console.log(!signs.includes(`${text}`))
        console.log(last_character)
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