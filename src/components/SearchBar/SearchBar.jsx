import { Formik, Form, Field, ErrorMessage } from "formik";
import toast from "react-hot-toast";
import { CiSearch } from "react-icons/ci";
import css from "./SearchBar.module.css";

const SearchBar = ({ handleSearch }) => {
  const onSubmit = async (value, { resetForm }) => {
    if (!value.search.trim().length) {
      toast.error("Enter something to search 😎");
      return;
    }
    await handleSearch(value.search);
    resetForm();
  };
  return (
    <>
      <header className={css.container}>
        <Formik onSubmit={onSubmit} initialValues={{ search: "" }}>
          {({ isSubmitting }) => (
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

              <ErrorMessage name="search" component="div" />
              <button className={css.btn} type="submit" disabled={isSubmitting}>
                {isSubmitting ? "..." : "Submit"}
              </button>
            </Form>
          )}
        </Formik>
      </header>
    </>
  );
};

export default SearchBar;
