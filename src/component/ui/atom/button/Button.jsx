export default function Button({ onclick, type, classname, children, disabled }) {
    return <button type={type} onClick={onclick} disabled={disabled} className={classname}>{children}</button>
}