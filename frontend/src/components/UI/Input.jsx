export default function Input({ labelText, id, ...props }) {
  return (
    <p className="control">
      <label htmlFor={id}>{labelText}</label>
      <input id={id} name={id} {...props} required />
    </p>
  );
}
