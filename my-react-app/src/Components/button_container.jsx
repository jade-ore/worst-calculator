import './components.css'
import Button from './button';

function ButtonContainer() {

    const list_of_symbols = ['0', '1', '2']
    const button_list = list_of_symbols.map(symb => <Button text={symb}></Button>)
    return(
        <div>
            {button_list}
        </div>
    );
}

export default ButtonContainer