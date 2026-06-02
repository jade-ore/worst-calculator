import './components.css'

function ButtonContainer({on_clear_click, on_equal_click, on_button_click}) {

    const list_of_symbols = [
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.',
        '+', '-', '*', '/', 'C', '='
    ]

    const button_list = list_of_symbols.map(symb => {
    if (symb == 'C') {
        return <button className='calc-button' onClick={on_clear_click}>{symb}</button>
    }
    if (symb == '=') {
        return <button className='calc-button' onClick={on_equal_click}>{symb}</button>
    }
    return <button className='calc-button' onClick={() => on_button_click(`${symb}`)}>{symb}</button>
})
    return(
        <div className='button-container'>
            {button_list}
        </div>
    );
}

export default ButtonContainer