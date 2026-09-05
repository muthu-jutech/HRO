import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Coins, History, Plus } from "lucide-react";

interface CreditBalanceProps {
  balance: number;
  onPurchaseCredits?: () => void;
  onViewHistory?: () => void;
}

export function CreditBalance({ balance, onPurchaseCredits, onViewHistory }: CreditBalanceProps) {
  return (
    <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-purple-900">
            <Coins className="inline-block w-5 h-5 mr-2 text-purple-600" />
            Credit Balance
          </CardTitle>
          <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-300">
            Active
          </Badge>
        </div>
        <CardDescription className="text-purple-700">
          Use credits to view resumes and search candidates
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-3xl font-bold text-purple-900">{balance}</p>
            <p className="text-sm text-purple-600">Credits Available</p>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="border-purple-300 text-purple-700 hover:bg-purple-100"
              onClick={onViewHistory}
            >
              <History className="w-4 h-4 mr-1" />
              History
            </Button>
            <Button
              size="sm"
              className="bg-purple-600 hover:bg-purple-700"
              onClick={onPurchaseCredits}
            >
              <Plus className="w-4 h-4 mr-1" />
              Purchase
            </Button>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-purple-700">Resume Views</span>
            <span className="font-medium text-purple-900">1 credit each</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-purple-700">Skill Search</span>
            <span className="font-medium text-purple-900">2 credits each</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-purple-700">Experience Search</span>
            <span className="font-medium text-purple-900">2 credits each</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}