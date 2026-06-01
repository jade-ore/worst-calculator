import Wrapper from "./Components/wrapper";
import NumberDisplay from "./Components/number_display";
import Button from "./Components/button";
import ButtonContainer from "./Components/button_container";


function App() {
    return(
        <>
            <Wrapper>
                <NumberDisplay text="hello"></NumberDisplay> 
                <Button text="+"></Button>
                <ButtonContainer></ButtonContainer>
            </Wrapper>

        </>
    );
}

export default App;