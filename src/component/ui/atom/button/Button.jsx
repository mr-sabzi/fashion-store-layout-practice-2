export default function Button({ onclick, classname, children}) {
    return <button onClick={onclick} className={classname}>{children}</button>
}