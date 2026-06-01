import './components.css'

function ButtonContainer({on_mix_click, on_equal_click}) {

    const list_of_symbols = [
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
        '+', '-', '*', '/', 'R', '='
    ]

    const button_list = list_of_symbols.map(symb => {
    if (symb == 'R') {
        return <button onClick={on_mix_click}>{symb}</button>
    }
    if (symb == '=') {
        return <button onClick={on_equal_click}>{symb}</button>
    }
    return <button>{symb}</button>
})
    return(
        <div className='button-container'>
            {button_list}
        </div>
    );
}

export default ButtonContainer