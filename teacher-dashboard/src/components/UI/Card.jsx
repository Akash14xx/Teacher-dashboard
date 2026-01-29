const Card = ({ children, className = '', hover = true }) => {
  return (
    <div className={`gradient-card ${hover ? 'hover:shadow-lg' : ''} ${className}`}>
      {children}
    </div>
  )
}

export default Card

export const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
    {children}
  </div>
)

export const CardBody = ({ children, className = '' }) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
)

export const CardFooter = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-t border-gray-200 ${className}`}>
    {children}
  </div>
)