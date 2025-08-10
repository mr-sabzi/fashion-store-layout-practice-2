export default function Input({ type, placholder, classname, onChange, ...rest}) {
    return <input type={type} {...rest} placeholder={placholder} className={classname} onChange={onChange}/>
}