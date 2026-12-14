import { ErrorMessage, Field } from "formik";
export default function Input({ type, name, placeholder, icon, ...props }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5 justify-center">
        <label
          className="text-[12px] font-semibold leading-4 text-[#CAD5E2] uppercase"
          htmlFor={name}
        >
          {name}
        </label>

        <Field name={name}>
          {({ field }) => (
            <>
              {!field.value && (
                <span className="absolute pl-3 pt-5 pointer-events-none flex items-center gap-1.5 text-gray-400 text-sm">
                  {icon}
                  <span>{placeholder}</span>
                </span>
              )}

              <input
                {...field}
                {...props}
                id={name}
                type={type}
                onChange={(e) => {
                  field.onChange(e);
                  if (props.onChange) {
                    props.onChange(e);
                  }
                }}
                className="py-2.5 pl-1 flex-1 min-w-0 text-sm text-primary font-light bg-[#1D293DCC] border border-[#314158] rounded-xl placeholder:text-[#62748E] focus:outline-none focus:ring-2 focus:ring-blue-950"
              />
            </>
          )}
        </Field>
        <ErrorMessage name={name} component={"p"} className="text-white" />
      </div>
    </div>
  );
}
