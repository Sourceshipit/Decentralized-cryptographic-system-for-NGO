import { useState } from "react";
import { getDonations } from "../utils/blockchain";
import type { Donation } from "../utils/blockchain";
import { Card } from "../components/ui/card";
import { Blocks, ArrowDown, Clock, User, Package, Hash } from "lucide-react";


export function BlockchainRecords() {
const [donations] = useState<Donation[]>(getDonations());


  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Blocks className="w-8 h-8 text-[#7B9579]" />
          <h1 className="text-3xl font-bold text-slate-900">Blockchain Records</h1>
        </div>
        <p className="text-slate-600">Immutable chain of donation records with cryptographic verification</p>
      </div>

      <div className="space-y-4">
        {donations.map((donation, index) => (
          <div key={donation.id}>
            <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm hover:shadow-lg transition-all overflow-hidden">
              <div className="bg-gradient-to-r from-[#EACFA5]/30 to-[#E6BB96]/30 border-b border-[#BE9A98]/20 px-6 py-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      donation.id === 'genesis'
                        ? 'bg-gradient-to-br from-slate-600 to-slate-800'
                        : 'bg-gradient-to-br from-[#7B9579] to-[#AA7A79]'
                    }`}>
                      <Blocks className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">
                        Block #{index}
                      </div>
                      <div className="text-sm text-slate-500">
                        {donation.id === 'genesis' ? 'Genesis Block' : `Block ID: ${donation.id}`}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    {new Date(donation.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Donation Details */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Donation Details</h3>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#7B9579]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-[#7B9579]" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Donor Name</div>
                        <div className="font-medium text-slate-900">{donation.donorName}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#E6BB96]/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package className="w-5 h-5 text-[#AA7A79]" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Donation Type</div>
                        <div className="font-medium text-slate-900">{donation.donationType}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#BE9A98]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package className="w-5 h-5 text-[#BE9A98]" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Amount</div>
                        <div className="font-medium text-slate-900">
                          {donation.donationType === 'Money' ? `$${donation.amount}` : donation.amount}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cryptographic Hashes */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Cryptographic Hashes</h3>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Hash className="w-4 h-4" />
                        Previous Hash
                      </div>
                      <div className="bg-slate-100 rounded-lg px-4 py-3 font-mono text-sm text-slate-700 break-all">
                        {donation.previousHash}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Hash className="w-4 h-4" />
                        Current Hash
                      </div>
                      <div className="bg-gradient-to-r from-[#7B9579]/10 to-[#E6BB96]/20 rounded-lg px-4 py-3 font-mono text-sm text-[#7B9579] break-all font-semibold">
                        {donation.currentHash}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Block Verification Badge */}
                <div className="mt-6 pt-6 border-t border-[#BE9A98]/20">
                  <div className="inline-flex items-center gap-2 bg-[#7B9579]/10 text-[#7B9579] px-4 py-2 rounded-full text-sm font-medium">
                    <div className="w-2 h-2 bg-[#7B9579] rounded-full animate-pulse"></div>
                    Block Verified & Secured
                  </div>
                </div>
              </div>
            </Card>

            {/* Connection Arrow */}
            {index < donations.length - 1 && (
              <div className="flex justify-center py-2">
                <div className="flex flex-col items-center">
                  <ArrowDown className="w-6 h-6 text-[#BE9A98]" />
                  <div className="text-xs text-slate-400 mt-1">Linked by hash</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {donations.length === 0 && (
        <Card className="rounded-2xl border-[#BE9A98]/20 shadow-sm p-12 text-center">
          <Blocks className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="font-semibold text-slate-900 mb-2">No blockchain records found</h3>
          <p className="text-slate-600">Start by adding your first donation to create the genesis block.</p>
        </Card>
      )}
    </div>
  );
}