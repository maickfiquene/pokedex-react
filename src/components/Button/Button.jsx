function Button({ children, ...props }) {
  return (
    <button type="button" className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50" {...props}>
      {children}
    </button>
  )
}

export default Button
