import { useState } from "react";
import { useNavigate } from "react-router";
import { addDonation } from "../utils/blockchain";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Plus, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";


export function AddDonation() {
  const navigate = useNavigate();
const [formData, setFormData] = useState<{
  donorName: string;
  donationType: "Money" | "Food" | "Clothing" | "";
  amount: string;
}>({
  donorName: "",
  donationType: "",
  amount: "",
});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [newHash, setNewHash] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.donorName || !formData.donationType || !formData.amount) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    // Simulate blockchain processing
    setTimeout(() => {
      const newDonation = addDonation({
        donorName: formData.donorName,
        donationType: formData.donationType as 'Money' | 'Food' | 'Clothing',
        amount: formData.amount,
      });

      setNewHash(newDonation.currentHash);
      setShowSuccess(true);
      setIsSubmitting(false);
      
      toast.success("Donation added successfully!");

      // Reset form
      setFormData({
        donorName: "",
        donationType: "",
        amount: "",
      });

      // Hide success message and redirect after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
        navigate("/blockchain");
      }, 3000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="p-4 md:p-8 max-w-2xl mx-auto">
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-lg">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-[#7B9579]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-[#7B9579]" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Donation Added Successfully!</h2>
            <p className="text-slate-600 mb-6">Your donation has been recorded on the blockchain.</p>
            
            <div className="bg-[#EACFA5]/20 rounded-xl p-4 mb-6">
              <div className="text-xs text-slate-500 mb-2">Transaction Hash</div>
              <div className="font-mono text-sm text-[#7B9579] break-all">{newHash}</div>
            </div>

            <p className="text-sm text-slate-500">Redirecting to blockchain records...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Plus className="w-8 h-8 text-[#7B9579]" />
          <h1 className="text-3xl font-bold text-slate-900">Add Donation</h1>
        </div>
        <p className="text-slate-600">Record a new donation on the blockchain</p>
      </div>

      <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm">
        <CardHeader className="border-b border-[#BE9A98]/20">
          <CardTitle className="text-xl">Donation Information</CardTitle>
          <p className="text-sm text-slate-500">Fill in the details to create a new blockchain entry</p>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="donorName" className="text-sm font-medium text-slate-700">
                Donor Name
              </Label>
              <Input
                id="donorName"
                type="text"
                placeholder="Enter donor's full name"
                value={formData.donorName}
                onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                className="rounded-xl border-slate-300 focus:border-[#7B9579] focus:ring-[#7B9579]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="donationType" className="text-sm font-medium text-slate-700">
                Donation Type
              </Label>
              <Select
                value={formData.donationType}
                onValueChange={(value) => setFormData({ ...formData, donationType: value as "Money" | "Food" | "Clothing" | "" })}
              >
                <SelectTrigger className="rounded-xl border-slate-300 focus:border-[#7B9579] focus:ring-[#7B9579]">
                  <SelectValue placeholder="Select donation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Money">Money</SelectItem>
                  <SelectItem value="Food">Food</SelectItem>
                  <SelectItem value="Clothing">Clothing</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sm font-medium text-slate-700">
                Amount
              </Label>
              <Input
                id="amount"
                type="text"
                placeholder={
                  formData.donationType === "Money"
                    ? "Enter amount in dollars"
                    : formData.donationType === "Food"
                    ? "Enter weight in kg"
                    : formData.donationType === "Clothing"
                    ? "Enter number of items"
                    : "Enter amount"
                }
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="rounded-xl border-slate-300 focus:border-[#7B9579] focus:ring-[#7B9579]"
              />
              {formData.donationType && (
                <p className="text-xs text-slate-500">
                  {formData.donationType === "Money" && "e.g., 500 (in dollars)"}
                  {formData.donationType === "Food" && "e.g., 25 (in kilograms)"}
                  {formData.donationType === "Clothing" && "e.g., 15 (number of items)"}
                </p>
              )}
            </div>

            <div className="bg-[#7B9579]/10 border border-[#7B9579]/30 rounded-xl p-4">
              <h4 className="font-medium text-[#7B9579] mb-2 text-sm">Blockchain Security</h4>
              <p className="text-xs text-slate-700">
                This donation will be cryptographically hashed and linked to the previous block, ensuring immutability and transparency.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-[#7B9579] hover:bg-[#6a8469] text-white rounded-xl py-6"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2" />
                    Add to Blockchain
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard")}
                className="rounded-xl border-2 border-[#BE9A98] text-[#AA7A79] hover:bg-[#BE9A98]/10"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}