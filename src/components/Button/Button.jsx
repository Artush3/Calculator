import clsx from "clsx"
import styles from "./Button.module.scss"

const Button = (props) => {
    const {
        className, 
        children,
        onClick,
        ...extra
    } = props

    return (
        <button onClick={onClick} {...extra} type="button" className={clsx(styles.button, styles[className])}>
            {children}
        </button>
    )
}

export default Button