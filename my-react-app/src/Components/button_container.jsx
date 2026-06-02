import { useEffect, useState } from 'react'
import './components.css'

function ButtonContainer({on_clear_click, on_equal_click, on_button_click}) {

    const [list_of_symbols, set_list_of_symbols] = useState([
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.',
        '+', '-', '*', '/', 'C', '=', 'Mix'
    ])

    const on_mix_click = () => {
        const min = 0
        const max = 18
        let arr = []
        const copy = [...list_of_symbols]
        
        for (let i = 0; i < 18; i++) {
            const index = Math.floor(Math.random() * copy.length);
            const letter = copy.splice(index, 1)[0]
            console.log(copy)
            arr.push(letter)
        }
        
        set_list_of_symbols(arr)
        console.log(list_of_symbols)
    }   

    const button_list = list_of_symbols.map(symb => {
    if (symb == 'C') {
        return <button key={symb} className='calc-button' onClick={() => {{on_clear_click}; on_mix_click();}}>{symb}</button>
    }
    if (symb == '=') {
        return <button key={symb} className='calc-button' onClick={() => {{on_equal_click}; on_mix_click();}}>{symb}</button>
    }
    if (symb == 'Mix') {
        return <button id='mix' key={symb} onClick={on_mix_click} className='calc-button' id='mix'>{symb}</button>
    }
    return <button key={symb} className='calc-button' onClick={() => {{on_button_click(`${symb}`)}; on_mix_click();}}>{symb}</button>
})

    useEffect(on_mix_click, [])

    return(
        <div className='button-container'>
            {button_list}
        </div>
    );
}

export default ButtonContainer