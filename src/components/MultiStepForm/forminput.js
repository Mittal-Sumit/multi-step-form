const FormInput = (props) => {
  const {
    handleSubmit,
    handleBack,
    handleInputChange,
    forms,
    formData,
    index,
  } = props;
  return (
    <form className=" flex flex-col" onSubmit={handleSubmit}>
      {index > 0 && (
        <a href="/" onClick={handleBack}>
          Back
        </a>
      )}
      <label>{forms[index].label}</label>
      <input
        required
        value={formData[forms[index].id]}
        id={forms[index].id}
        onChange={handleInputChange}
        type={forms[index].inputType}
        placeholder={forms[index].placeholder}
        className=" border-2"
      />
      <button>{forms[index].buttonName}</button>
    </form>
  );
};

export default FormInput;
