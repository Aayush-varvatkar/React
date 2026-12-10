
// useRef is a React Hook that lets you store a value that persists between renders without causing a re-render when that value changes.

// it prevents the re-rendering of the component when the value changes, which can be useful for storing mutable values that don't need to trigger a re-render.




import { useRef } from "react";
import { useState } from "react";

const Form = () => {

    const [products, setProducts] = useState([])



    const inputref = useRef({})

    const handleSubmit = (e) => {
        e.preventDefault();

        // console.log(inputref.current.name.value);
        // console.log(inputref.current.email.value);
        // console.log(inputref.current.password.value);
        // console.log(inputref.current.number.value);

        let newProduct = {
            name: inputref.current.name.value,
            email: inputref.current.email.value,
            password: inputref.current.password.value,
            number: inputref.current.number.value
        }
        setProducts([...products, newProduct])
        console.log(products);
    }

  return (
    <div>
      <form className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl space-y-5">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Registration Form
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
          ref = {(e)=>{inputref.current.name = e}}
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
          ref = {(e)=>{inputref.current.email = e}}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
          ref = {(e)=>{inputref.current.password = e}}
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
          ref = {(e)=>{inputref.current.number = e}}
            type="tel"
            placeholder="Enter your phone number"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
        onClick={handleSubmit}
          type="submit"
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
        >
          Register
        </button>
      </form>

      <h1>Products</h1>
        <ul>
            {products.map((product, index) => (
                <li key={index}>
                    <p>Name: {product.name}</p>
                    <p>Email: {product.email}</p>
                    <p>Password: {product.password}</p>
                    <p>Number: {product.number}</p>
                </li>
            ))}
        </ul>
    </div>
  );
};
export default Form;
