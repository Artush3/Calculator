import Screen from "../Screen/Screen"
import Keypad from "../Keypad/Keypad"
import clsx from "clsx"
import styles from "./Calculator.module.scss"
import useCalculator from "@/hooks/useCalculator"

const Calculator = () => {
    const {
        buttons,
        previousOperand,
        currentOperand
    } = useCalculator()

    return (
        <div 
            className={clsx(styles.calc, "container")} 
            role="application" 
            aria-label="Калькулятор"
        >
            <Screen previousOperand={previousOperand} currentOperand={currentOperand} />
            <Keypad buttons={buttons} />
        </div>
    )
}

export default Calculator
