import { useState, useEffect, useMemo, useCallback } from "react"

const useCalculator = () => {
    // состояния
    const [previousOperand, setPreviousOperand] = useState("0")
    const [currentOperand, setCurrentOperand] = useState("0")

    // вспомогательная переменная
    const signs = useMemo(() => ["/", "*", "-", "+"], [])

    const addPunctuationSing = useCallback((sing) => {
        setCurrentOperand(prev => {
            if(prev.at(-1) === "%" || prev === "Ошибка" || prev.at(-1) === ".") {
                return prev
            } else {
                const array = prev.split(/([-+/*])/)
                const lastElement = array.length - 1

                array[lastElement] = array[lastElement].at(-1) !== `${sing}` && !array[lastElement].includes(`${sing}`) ? `${array[lastElement]}${sing}` : array[lastElement]
                array[lastElement] = array[lastElement] === `${sing}` ? "" : array[lastElement]

                return array.join("")
            }
        })
    }, [])

    const clearAll = useCallback(() => {
        setPreviousOperand("0")
        setCurrentOperand("0")
    }, [])

    const addNumber = useCallback((number) => {
        setCurrentOperand(prev => {
            if(prev.at(-1) === "%") {
                return prev
            }

            if(prev.at(-1) === "0" && signs.includes(prev.at(-2))) {
                const array = prev.split(/([-+/*])/)
                const lastElement = array.length - 1

                array[lastElement] = number

                return array.join("")
            }

            if(prev === "0" || prev === "Ошибка") {
                return number
            } else {
                return `${prev}${number}`
            }
        })
    }, [signs])

    const deleteLastSymbol = useCallback(() => {
        setCurrentOperand(prev => {
            if(prev === "Ошибка") {
                return "0"
            }

            if(prev.length > 1) {
                return prev.slice(0, -1)
            } else {
                return "0"
            }
        })
    }, [])

    const addSign = useCallback((sign) => {
        setCurrentOperand(prev => {
            if(prev === "Ошибка") {
                return prev
            }

            if(!signs.includes(prev.at(-1)) && prev.at(-1) !== ".") {
                return `${prev}${sign}`
            } else {
                return prev
            }
        })
    }, [signs])

    const getResult = useCallback(() => {
        setCurrentOperand(prev => {
            const listWithNumber = prev.split(/([-+/*])/)

            if(prev === "Ошибка" || listWithNumber.at(-1) === "" || listWithNumber.length === 1) {
                return prev
            }

            if(prev.at(-1) === "0" && (prev.at(-2) === "*" || prev.at(-2) === "/")) {
                setPreviousOperand(listWithNumber.join(''))
                return "Ошибка"
            }

            const listWithExpressions = listWithNumber.map(element => {
                if(element.includes("%")) {
                    return element.slice(0, -1)/100
                }

                return element
            }).join('')

            try {
                const result = Function('"use strict"; return String(' + listWithExpressions + ')')();
                setPreviousOperand(listWithNumber)
                return result
            } catch (e) {
                console.error('Ошибка вычисления:', e);
            }
        })
    }, [])

    useEffect(() => {
        const onKeyPress = (event) => {
            for(let i = 0; i <= 9; i++) {
                if(event.key === `${i}`) {
                    addNumber(`${i}`)
                }
            }

            if(signs.includes(event.key)) {
                addSign(event.key)
            }

            switch(event.key) {
                case "%":
                    addPunctuationSing("%")
                    break
                case "Backspace":
                    deleteLastSymbol()
                    break
                case "Escape":
                    clearAll()
                    break
                case ".":
                    addPunctuationSing(".")
                    break
                case "Enter":
                    getResult()
                    break
                case "=":
                    getResult()
                    break
            }
        }

        document.addEventListener('keydown', onKeyPress);
        
        return () => {
            document.removeEventListener('keydown', onKeyPress);
        };
    }, [addNumber, addSign, deleteLastSymbol, getResult, signs, clearAll, addPunctuationSing]);

    const buttons = useMemo(() => {
        return [
            {
                "content": "C",
                "category": "special",
                "label": "Очистить",
                "onClick": clearAll
            },
            {
                "content": "%",
                "category": "special",
                "label": "Процент",
                "onClick": () => addPunctuationSing("%")
            },
            {
                "content": "⌫",
                "category": "special",
                "label": "Удалить последнее",
                "onClick": deleteLastSymbol
            },
            {
                "content": "9",
                "category": "default",
                "label": "Цифра 9",
                "onClick": () => addNumber("9")
            },
            {
                "content": "8",
                "category": "default",
                "label": "Цифра 8",
                "onClick": () => addNumber("8")
            },
            {
                "content": "/",
                "category": "arithmetic",
                "label": "Деление",
                "onClick": () => addSign("/")
            },
            {
                "content": "7",
                "category": "default",
                "label": "Цифра 7",
                "onClick": () => addNumber("7")
            },
            {
                "content": "6",
                "category": "default",
                "label": "Цифра 6",
                "onClick": () => addNumber("6")
            },
            {
                "content": "*",
                "category": "arithmetic",
                "label": "Умножение",
                "onClick": () => addSign("*")
            },
            {
                "content": "5",
                "category": "default",
                "label": "Цифра 5",
                "onClick": () => addNumber("5")
            },
            {
                "content": "4",
                "category": "default",
                "label": "Цифра 4",
                "onClick": () => addNumber("4")
            },
            {
                "content": "-",
                "category": "arithmetic",
                "label": "Вычитание",
                "onClick": () => addSign("-")
            },          
            {
                "content": "3",
                "category": "default",
                "label": "Цифра 3",
                "onClick": () => addNumber("3")
            },
            {
                "content": "2",
                "category": "default",
                "label": "Цифра 2",
                "onClick": () => addNumber("2")
            },
            {
                "content": "+",
                "category": "arithmetic",
                "label": "Сложение",
                "onClick": () => addSign("+")
            },
            {
                "content": "1",
                "category": "default",
                "label": "Цифра 1",
                "onClick": () => addNumber("1")
            },
            {
                "content": "0",
                "category": "default",
                "label": "Цифра 0",
                "onClick": () => addNumber("0")
            },
            {
                "content": "=",
                "category": "arithmetic",
                "label": "Равно",
                "onClick": getResult
            },
            {
                "content": ".",
                "category": "default",
                "label": "Десятичная точка",
                "onClick": () => addPunctuationSing(".")
            }
    ]}, [addNumber, addSign, clearAll, deleteLastSymbol, getResult, addPunctuationSing])

    return {
        buttons,
        previousOperand,
        currentOperand
    }
}

export default useCalculator