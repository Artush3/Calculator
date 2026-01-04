import clsx from "clsx"
import styles from "./Screen.module.scss"

const Screen = (props) => {
    const {
        previousOperand,
        currentOperand
    } = props

    return (
        <div 
            className={styles.screen} 
            role="status" 
            aria-live="polite"
            aria-atomic="true"
            aria-relevant="all"
        >
            <div 
                className={clsx(styles.prevOperand, "h1")}
                aria-hidden="true"
            >
                {previousOperand}
            </div>
            <div className={clsx(styles.currentOperand, "h1")}>
                <output 
                    id="calculator-output"
                    aria-label="Текущий результат"
                    aria-live="polite"
                >
                    {currentOperand}
                </output>
            </div>
        </div>
    )
}

export default Screen