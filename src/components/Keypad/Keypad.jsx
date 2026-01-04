import Button from "../Button/Button"
import styles from "./Keypad.module.scss"
import { memo } from "react"

const Keypad = (props) => {
    const {
        buttons
    } = props
    
    return (
        <ul 
            className={styles.keypad} 
            role="group" 
            aria-label="Цифровая клавиатура"
        >    
            {buttons.map(element => (
                <Button 
                    key={element.content}
                    className={element.category}
                    aria-label={element.label}
                    onClick={element.onClick}
                >
                    {element.content}
                </Button>
            ))}
        </ul>
    )
}

export default memo(Keypad)