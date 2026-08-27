import './searchBar.css'
import { IoSearch } from "react-icons/io5";
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const SearchBar = () => {
  const {register, handleSubmit, formState: { errors }} = useForm()
  const navigate = useNavigate()
  const onSubmit = (data) => {
    const value = data.search.trim().toLowerCase()
    if(!value) return
    navigate(`/courses?search=${value}`)
  }
  return (
    <section className="searchBar">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-field">
          <IoSearch className='search-icon' />
          <input
            type="text"
            placeholder="Search Course"
            {...register("search", { pattern: /^[A-Za-z]+$/ })}
          />
          <button className="btn">Search</button>
        </div>

        {errors.search && (
          <p className="message-error">
            {errors.search.type === "pattern" && "Invaild Course Name."}
          </p>
        )}
        </form>
    </section>
  );
}

export default SearchBar