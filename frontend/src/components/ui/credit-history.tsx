import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History, ArrowDown, ArrowUp, Eye, Search } from "lucide-react";

interface CreditTransaction {
  id: string;
  type: 'purchase' | 'resume_view' | 'skill_search' | 'experience_search' | 'allocation';
  amount: number;
  description: string;
  date: string;
  balance: number;
}

const mockTransactions: CreditTransaction[] = [
  {
    id: '1',
    type: 'purchase',
    amount: 25,
    description: 'Purchased 25 credits package',
    date: '2026-09-01T10:30:00Z',
    balance: 25
  },
  {
    id: '2',
    type: 'resume_view',
    amount: -1,
    description: 'Viewed resume - John Developer',
    date: '2026-09-01T11:15:00Z',
    balance: 24
  },
  {
    id: '3',
    type: 'skill_search',
    amount: -2,
    description: 'Searched candidates by React skills',
    date: '2026-09-01T14:20:00Z',
    balance: 22
  },
  {
    id: '4',
    type: 'allocation',
    amount: 10,
    description: 'Credits allocated by Super Admin',
    date: '2026-09-02T09:00:00Z',
    balance: 32
  },
  {
    id: '5',
    type: 'experience_search',
    amount: -2,
    description: 'Searched senior level candidates',
    date: '2026-09-02T16:45:00Z',
    balance: 30
  }
];

interface CreditHistoryProps {
  trigger?: React.ReactNode;
}

export function CreditHistory({ trigger }: CreditHistoryProps) {
  const getTransactionIcon = (type: CreditTransaction['type']) => {
    switch (type) {
      case 'purchase':
      case 'allocation':
        return <ArrowDown className="w-4 h-4 text-green-600" />;
      case 'resume_view':
        return <Eye className="w-4 h-4 text-blue-600" />;
      case 'skill_search':
      case 'experience_search':
        return <Search className="w-4 h-4 text-orange-600" />;
      default:
        return <History className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTransactionBadge = (type: CreditTransaction['type']) => {
    switch (type) {
      case 'purchase':
        return <Badge className="bg-green-100 text-green-800">Purchase</Badge>;
      case 'allocation':
        return <Badge className="bg-purple-100 text-purple-800">Allocation</Badge>;
      case 'resume_view':
        return <Badge className="bg-blue-100 text-blue-800">Resume View</Badge>;
      case 'skill_search':
        return <Badge className="bg-orange-100 text-orange-800">Skill Search</Badge>;
      case 'experience_search':
        return <Badge className="bg-yellow-100 text-yellow-800">Experience Search</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || <Button variant="outline">View History</Button>}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            Credit Transaction History
          </DialogTitle>
          <DialogDescription>
            Track your credit usage and allocations
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-3">
            {mockTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-full">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{transaction.description}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(transaction.date).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    {getTransactionBadge(transaction.type)}
                  </div>
                  <p
                    className={`font-semibold ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {transaction.amount > 0 ? '+' : ''}
                    {transaction.amount}
                  </p>
                  <p className="text-xs text-gray-500">Balance: {transaction.balance}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}