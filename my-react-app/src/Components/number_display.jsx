import './components.css'

function NumberDisplay({text}) {
    console.log(text)
    return(
        <div className='number-display'>
            <p>{text}</p>
        </div>
    );
}

export default NumberDisplay