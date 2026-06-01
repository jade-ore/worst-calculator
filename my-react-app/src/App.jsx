import Wrapper from "./Components/wrapper";
import NumberDisplay from "./Components/number_display";
import ButtonContainer from "./Components/button_container";


function App() {
    return(
        <>
            <Wrapper>
                <NumberDisplay text="hello"></NumberDisplay> 
                <ButtonContainer></ButtonContainer>
            </Wrapper>

        </>
    );
}

export default App;