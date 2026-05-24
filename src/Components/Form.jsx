import React from 'react'
import { useState, useEffect } from 'react'

const initialValues = {
  fullname: '',
  email: '',
  phone: '',
  message: ''
}

const Form = () => {
  const [formValues, setFormValues] = useState(initialValues)
  const [formErrors, setFormErrors] = useState({})
  const [isSubmit, setIsSubmit] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormValues({ ...formValues, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validate(formValues)
    setFormErrors(errors)
    setIsSubmit(true)

    if (Object.keys(errors).length === 0) {
      try {
        const response = await fetch('https://whitebricks.com/tsacademy.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formValues)
        })
        if (!response.ok) throw new Error()
        setFormValues(initialValues)
      } catch {
        alert('Something went wrong, please try again.')
      }
    }
  }

  useEffect(() => {
    if (Object.keys(formErrors).length === 0 && isSubmit) {
      const timer = setTimeout(() => {
        setIsSubmit(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [formErrors])

  const validate = (values) => {
    const errors = {}
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
    if (!values.fullname) errors.fullname = 'Full name is required'
    if (!values.email) {
      errors.email = 'Email is required'
    } else if (!regex.test(values.email)) {
      errors.email = 'Please enter a valid email'
    }
    if (!values.phone) errors.phone = 'Phone number is required'
    if (!values.message) errors.message = 'Message is required'
    return errors
  }

  return (
    <section id='form' className='pt-9 mb-15 px-2 lg:mx-7 lg:py-15'>
      <div className="form lg:mx-16 p-5">
        {isSubmit && (
          Object.keys(formErrors).length === 0 ? (
            <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-5' role="alert">
              <strong className='font-bold'>✅ Form Submitted Successfully</strong>
            </div>
          ) : (
            <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-5' role="alert">
              <strong className='font-bold'>❌ Please fix the following errors</strong>
            </div>
          )
        )}
        <div>
          <h2 className='text-[#164BAF] mb-5 text-3xl font-semibold text-center'>Have Questions About Planetary Science?</h2>
          <p className='text-[#0F2A44] px-3 text-center'>Interested in learning more about space, astronomy, or how planetary data is collected and analyzed? Reach out and we'll get back to you.</p>
        </div>
        <form className='mt-5' onSubmit={handleSubmit}>
          <div className='lg:flex w-full'>
            <div className='w-full mb-3 lg:w-1/2 lg:pr-4'>
              <label htmlFor="fullname">Full Name</label><br />
              <input type="text" name='fullname' id='fullname' placeholder='Full name' className='border-gray-300 border w-full lg:mr-7 p-3 rounded-md mt-2' value={formValues.fullname} onChange={handleChange} />
              <p className='text-red-500'>{formErrors.fullname}</p>
            </div>
            <div className='w-full mb-3 lg:w-1/2'>
              <label htmlFor="email">Email</label><br />
              <input type="email" name='email' id='email' placeholder='example@example.com' className='border-gray-300 border w-full lg:mr-7 p-3 rounded-md mt-2' value={formValues.email} onChange={handleChange} />
              <p className='text-red-500'>{formErrors.email}</p>
            </div>
          </div>
          <div className='lg:flex w-full'>
            <div className='w-full mb-3 lg:w-1/2 lg:pr-4'>
              <label htmlFor="phone">Phone Number</label><br />
              <input type="text" name='phone' id='phone' placeholder='Please enter a valid phone number' className='border border-gray-300 w-full lg:mr-7 p-3 rounded-md mt-2' value={formValues.phone} onChange={handleChange} />
              <p className='text-red-500'>{formErrors.phone}</p>
            </div>
            <div className='w-full mb-3 lg:w-1/2'>
              <label htmlFor="message">Message</label><br />
              <textarea name='message' id='message' placeholder='Enter your message' className='border-gray-300 border w-full lg:mr-7 p-3 rounded-md mt-2' value={formValues.message} onChange={handleChange} />
              <p className='text-[#616161] text-[15px]'>100 characters</p>
              <p className='text-red-500'>{formErrors.message}</p>
            </div>
          </div>
          <div className='w-5/6 m-auto lg:m-1 lg:w-84'>
            <button className='border border-[#164BAF] bg-[#164BAF] w-full py-2 px-3 mt-17 rounded-md text-white'>Submit</button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Form