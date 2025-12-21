import { Formik, Form, Field } from "formik";
import toast from "react-hot-toast";
import { CiSearch } from "react-icons/ci";
import css from "./SearchBar.module.css";

const SearchBar = ({ handleSearch, loader }) => {
  const onSubmit = (value, { resetForm }) => {
    if (!value.search.trim().length) {
      toast.error("Enter something to search 😎");
      return;
    }
    handleSearch(value.search);
    resetForm();
  };
  return (
    <>
      <header className={css.container}>
        <Formik onSubmit={onSubmit} initialValues={{ search: "" }}>
          <Form className={css.form}>
            <div className={css.fieldWrapper}>
              <Field
                className={css.searchInput}
                type="text"
                name="search"
                placeholder="Search images and photos"
              />
              <CiSearch className={css.icon} />
            </div>
            <button className={css.btn} type="submit" disabled={loader}>
              Submit
            </button>
          </Form>
        </Formik>
      </header>
    </>
  );
};

export default SearchBar;
