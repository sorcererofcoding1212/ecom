interface InputProps {
  label: string;
  id: string;
  placeholder: string;
  type?: string;
}

export const Input = ({
  label,
  id,
  placeholder,
  type = "text",
  ...props
}: InputProps) => {
  return (
    <div className="flex flex-col w-full gap-y-2">
      <label htmlFor={id} className="text-gray-800">{label}</label>
      <input
        {...props}
        type={type}
        className="px-6 py-3 rounded outline-none bg-zinc-100 border border-zinc-200"
        placeholder={placeholder}
      />
    </div>
  );
};
