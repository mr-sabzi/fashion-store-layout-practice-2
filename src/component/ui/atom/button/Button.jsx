export default function Button({ onclick, type, classname, children }) {
    return <button type={type} onClick={onclick} className={classname}>{children}</button>
}