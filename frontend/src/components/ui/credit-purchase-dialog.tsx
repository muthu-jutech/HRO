import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface CreditPackage {
  credits: number;
  price: number;
  popular?: boolean;
  bonus?: number;
}

const creditPackages: CreditPackage[] = [
  { credits: 10, price: 10 },
  { credits: 25, price: 22, popular: true },
  { credits: 50, price: 40, bonus: 5 },
  { credits: 100, price: 75, bonus: 15 },
  { credits: 250, price: 175, bonus: 35 },
];

interface CreditPurchaseDialogProps {
  trigger?: React.ReactNode;
  onPurchase?: (creditPackage: CreditPackage) => void;
}

export function CreditPurchaseDialog({ trigger, onPurchase }: CreditPurchaseDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || <Button>Purchase Credits</Button>}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Purchase Credits</DialogTitle>
          <DialogDescription>
            Select a credit package to boost your recruiting capabilities
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {creditPackages.map((pkg) => (
            <Card
              key={pkg.credits}
              className={`relative transition-all hover:shadow-lg ${
                pkg.popular ? 'border-purple-500 ring-2 ring-purple-500' : ''
              }`}
            >
              {pkg.popular && (
                <Badge className="absolute -top-2 -right-2 bg-purple-600">
                  Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-2xl text-purple-900">
                  {pkg.credits}
                  {pkg.bonus && (
                    <span className="text-sm text-green-600 ml-2">
                      +{pkg.bonus} bonus
                    </span>
                  )}
                </CardTitle>
                <CardDescription>Credits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold text-purple-900">
                      ${pkg.price}
                    </p>
                    <p className="text-sm text-purple-600">One-time payment</p>
                  </div>
                  <ul className="space-y-2 text-sm text-purple-700">
                    <li className="flex items-center">
                      <Check className="w-4 h-4 mr-2 text-green-600" />
                      {pkg.credits + (pkg.bonus || 0)} total credits
                    </li>
                    <li className="flex items-center">
                      <Check className="w-4 h-4 mr-2 text-green-600" />
                      Resume viewing access
                    </li>
                    <li className="flex items-center">
                      <Check className="w-4 h-4 mr-2 text-green-600" />
                      Advanced search filters
                    </li>
                    <li className="flex items-center">
                      <Check className="w-4 h-4 mr-2 text-green-600" />
                      No expiration date
                    </li>
                  </ul>
                  <Button
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    onClick={() => onPurchase?.(pkg)}
                  >
                    Purchase Package
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}