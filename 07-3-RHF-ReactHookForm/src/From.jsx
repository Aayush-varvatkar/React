
import { useForm } from "react-hook-form"

const Form = (setUser) => {

    const {register, handleSubmit, reset, formState: {errors}} = useForm( {mode: "onchange"})

    // const {register, handleSubmit, reset, formState: {errors}} = useForm()

    const submitform = (data) => {
        console.log(data);

        setUser(prev => [...prev, data])

        reset() 
    }

    console.log(errors);
    

  return(
    <div>
      <form 
      onSubmit={handleSubmit(submitform)}
      className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl space-y-5">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Registration Form
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
          {...register("name", {
            required: "Name is required",
          })}
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p>{errors.name?.message}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
          {...register("email", {
            required: "email is required", 
          })}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p>{errors.email?.message}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
        {...register("password", {
            required: "Password is required", 
            pattern: {
                value: /^\S+@\S+\.\S+$/,     // Regex value
                message: "Invalid email" 
            }
        })}
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p>{errors.password?.message}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
          {...register("number", {
            required: "number is required", 
            minLength :{
                value: 10,
                message: "Minimum 10 digits are required"
            },
            maxLength :{
                value: 10,
                message: "Maximum 10 digits are allowed"
            }
          })}
            type="tel"
            placeholder="Enter your phone number"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          /> 
          <p>{errors.number?.message}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
        >
          Register
        </button>
      </form>
    </div>
  )
};


export default Form;