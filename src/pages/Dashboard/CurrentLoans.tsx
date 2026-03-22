import CurrentLoanCard from './CurrentLoanCard'
const loan = {
  bookTitle: "The Great Gatsby",
  bookAuthor: "F. Scott Fitzgerald",
  coverImage: "https://images-na.ssl-images-amazon.com/images/I/81af+MCATTL.jpg",
  dueDate: new Date("2024-07-15"),
  status: "ACTIVE",
  remaningDays: 5,
  overdueDays: 0
}
function CurrentLoans() {
  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Books You're Currently Reading</h3>
      <div className='space-y-4'>
        {/* Placeholder for current loans list */}

        {[1,1,1,1].map((item, index) => (
          <CurrentLoanCard  
            key={index} 
            loan={loan}
          />
        ))}
      </div>
    </div>
  )
}

export default CurrentLoans
