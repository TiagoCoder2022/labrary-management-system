import { Clock10Icon } from 'lucide-react';
import GetStatusChip from './GetStatusChip';

import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';

interface CurrentLoanCardProps {
  loan: {
    coverImage: string;
    bookTitle: string;
    bookAuthor: string;
    dueDate: Date;
    status: string;
    remaningDays: number;
    overdueDays: number;
  };
}

function CurrentLoanCard({loan}: CurrentLoanCardProps) {
  return (
    <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl">
      <div className="flex items-center space-x-4 flex-1">
        <div className="">
          <img src={loan.coverImage} alt={loan.bookTitle} className="w-16 h-24 object-cover rounded-lg" />
        </div>

        <div className="flex-1">
          <h4 className="text-lg font-bold text-gray-900">{loan.bookTitle}</h4>
          <p className="text-gray-600 mb-2">by {loan.bookAuthor}</p>

          <div className="flex items-center space-x-4 text-sm">
            <div className="flex">
              <Clock10Icon className="text-gray-500" size={16} />
              <span className="ml-1 text-gray-500">Due: {new Date(loan.dueDate).toLocaleDateString()}</span>
            </div>
            <GetStatusChip status={loan.status} /> 
            <Chip label={`${loan.remaningDays > 0 ? loan.remaningDays : loan.overdueDays} days ${loan.remaningDays >=0 ? 'remaining' : 'overdue'}`} color="default" />
          </div>
        </div>
      </div>
      <div>
        <Button variant="outline" className="hover:bg-indigo-500 hover:text-white">View</Button>
      </div>
    </div>
  )
}

export default CurrentLoanCard
