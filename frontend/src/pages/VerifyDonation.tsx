import { useState } from "react";
import { verifyDonation } from "../utils/blockchain";
import type { Donation } from "../utils/blockchain";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { CheckCircle2, XCircle, Search, Shield } from "lucide-react";

export function VerifyDonation() {
  const [hash, setHash] = useState("");
  const [verificationResult, setVerificationResult] = useState<{
    verified: boolean;
    donation: Donation | null;
  } | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hash.trim()) {
      return;
    }

    setIsVerifying(true);

    // Simulate verification process
    setTimeout(() => {
      const donation = verifyDonation(hash.trim());
      setVerificationResult({
        verified: donation !== null,
        donation,
      });
      setIsVerifying(false);
    }, 1000);
  };

  const handleReset = () => {
    setHash("");
    setVerificationResult(null);
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8 text-[#7B9579]" />
          <h1 className="text-3xl font-bold text-slate-900">Verify Donation</h1>
        </div>
        <p className="text-slate-600">Verify the authenticity of a donation using its blockchain hash</p>
      </div>

      <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm mb-6">
        <CardHeader className="border-b border-[#BE9A98]/20">
          <CardTitle className="text-xl">Hash Verification</CardTitle>
          <p className="text-sm text-slate-500">Enter the transaction hash to verify its authenticity</p>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleVerify} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="hash" className="text-sm font-medium text-slate-700">
                Transaction Hash
              </Label>
              <Input
                id="hash"
                type="text"
                placeholder="Enter the blockchain hash to verify"
                value={hash}
                onChange={(e) => setHash(e.target.value)}
                className="rounded-xl border-slate-300 focus:border-[#7B9579] focus:ring-[#7B9579] font-mono"
                disabled={isVerifying}
              />
              <p className="text-xs text-slate-500">
                The hash is a unique identifier generated when the donation was recorded
              </p>
            </div>

            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={isVerifying || !hash.trim()}
                className="flex-1 bg-[#7B9579] hover:bg-[#6a8469] text-white rounded-xl py-6"
              >
                {isVerifying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Verify Hash
                  </>
                )}
              </Button>
              {verificationResult && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="rounded-xl border-2 border-[#BE9A98] text-[#AA7A79] hover:bg-[#BE9A98]/10"
                >
                  Reset
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Verification Result */}
      {verificationResult && (
        <Card className={`rounded-2xl shadow-lg border-2 ${
          verificationResult.verified
            ? 'border-[#7B9579]/50 bg-[#7B9579]/5'
            : 'border-red-300 bg-red-50'
        }`}>
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                verificationResult.verified
                  ? 'bg-[#7B9579]/10'
                  : 'bg-red-100'
              }`}>
                {verificationResult.verified ? (
                  <CheckCircle2 className="w-10 h-10 text-[#7B9579]" />
                ) : (
                  <XCircle className="w-10 h-10 text-red-600" />
                )}
              </div>
              <h2 className={`text-2xl font-bold mb-2 ${
                verificationResult.verified ? 'text-[#7B9579]' : 'text-red-900'
              }`}>
                {verificationResult.verified ? 'Donation Verified!' : 'Verification Failed'}
              </h2>
              <p className={verificationResult.verified ? 'text-[#6a8469]' : 'text-red-700'}>
                {verificationResult.verified
                  ? 'This donation exists in the blockchain and is authentic.'
                  : 'This hash was not found in the blockchain records.'}
              </p>
            </div>

            {verificationResult.verified && verificationResult.donation && (
              <div className="bg-white rounded-xl p-6 space-y-4">
                <h3 className="font-semibold text-slate-900 mb-4">Donation Details</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Donor Name</div>
                    <div className="font-medium text-slate-900">{verificationResult.donation.donorName}</div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-500 mb-1">Donation Type</div>
                    <div className="font-medium text-slate-900">{verificationResult.donation.donationType}</div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-500 mb-1">Amount</div>
                    <div className="font-medium text-slate-900">
                      {verificationResult.donation.donationType === 'Money'
                        ? `$${verificationResult.donation.amount}`
                        : verificationResult.donation.amount}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-500 mb-1">Timestamp</div>
                    <div className="font-medium text-slate-900">
                      {new Date(verificationResult.donation.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div>
                    <div className="text-xs text-slate-500 mb-2">Previous Hash</div>
                    <div className="bg-slate-50 rounded-lg px-4 py-3 font-mono text-xs text-slate-700 break-all">
                      {verificationResult.donation.previousHash}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-500 mb-2">Current Hash</div>
                    <div className="bg-gradient-to-r from-[#7B9579]/10 to-[#E6BB96]/20 rounded-lg px-4 py-3 font-mono text-xs text-[#7B9579] break-all font-semibold">
                      {verificationResult.donation.currentHash}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="inline-flex items-center gap-2 bg-[#7B9579]/10 text-[#7B9579] px-4 py-2 rounded-full text-sm font-medium">
                    <div className="w-2 h-2 bg-[#7B9579] rounded-full animate-pulse"></div>
                    Cryptographically Verified
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Help Section */}
      {!verificationResult && (
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm bg-gradient-to-br from-[#EACFA5]/20 to-[#E6BB96]/20">
          <CardContent className="p-6">
            <h3 className="font-semibold text-slate-900 mb-3">How to Verify</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex gap-2">
                <span className="text-[#7B9579] font-bold">1.</span>
                Obtain the transaction hash from a donation record
              </li>
              <li className="flex gap-2">
                <span className="text-[#7B9579] font-bold">2.</span>
                Copy and paste the complete hash into the verification field
              </li>
              <li className="flex gap-2">
                <span className="text-[#7B9579] font-bold">3.</span>
                Click "Verify Hash" to check its authenticity on the blockchain
              </li>
              <li className="flex gap-2">
                <span className="text-[#7B9579] font-bold">4.</span>
                View the complete donation details if verification is successful
              </li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}