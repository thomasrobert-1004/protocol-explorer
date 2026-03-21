import React, { useState, useEffect } from "react";
import { Hexagon, Search, Activity, Wifi, Wallet, LogOut, Copy, ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";

import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ShieldCheck, RefreshCcw, Key } from "lucide-react";

export default function DashboardHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [latency, setLatency] = useState(24);
  const [blockHeight, setBlockHeight] = useState(18742469);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [mnemonic, setMnemonic] = useState<string[]>([]);
  const [step, setStep] = useState(1);

  const generateNativeWallet = () => {
    const words = ["alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "iota", "kappa", "lambda", "mu"];
    setMnemonic(words);
    setStep(2);
  };

  const finalizeNativeWallet = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setWalletAddress("0xPROTO_" + Math.random().toString(36).substring(2, 10).toUpperCase());
      setIsConnecting(false);
      setIsWalletModalOpen(false);
      setStep(1);
      toast({
        title: "Protocol Wallet Active",
        description: "Your native identity is now linked to the mainnet.",
      });
    }, 1500);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 15) + 18);
      setBlockHeight(prev => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    toast({
      title: "Search Initiated",
      description: `Searching for: ${searchQuery.slice(0, 20)}...`,
    });
  };

  const connectWallet = async () => {
    setIsConnecting(true);
    // Simulate wallet connection delay
    await new Promise(resolve => setTimeout(resolve, 800));
    const mockAddress = "0x71C2496123456789ABCDEF0123456789ABCDEF01";
    setWalletAddress(mockAddress);
    setIsConnecting(false);
    toast({
      title: "Wallet Connected",
      description: "Successfully connected to Protocol Mainnet",
    });
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    toast({
      title: "Wallet Disconnected",
      variant: "destructive",
    });
  };

  const copyAddress = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard",
      });
    }
  };

  return (
    <header className="flex flex-col lg:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-border/50 animate-fade-in bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3 self-start lg:w-1/4">
        <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary shadow-inner border border-primary/20">
          <Hexagon className="h-5 w-5" strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-foreground leading-none">
            Protocol Explorer
          </h1>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest">Mainnet-Alpha</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSearch} className="relative w-full lg:max-w-xl mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/70" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by address, tx hash, block..."
          className="h-10 w-full rounded-lg bg-secondary/50 border border-border/50 pl-10 pr-4 
            text-sm text-foreground placeholder:text-muted-foreground/50
            focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all shadow-sm"
        />
      </form>

      <div className="flex items-center gap-3 self-start lg:justify-end lg:w-1/4">
        <div className="hidden xl:flex flex-col items-end gap-0.5">
          <div className="flex items-center gap-1 text-[9px] text-muted-foreground uppercase tracking-widest font-bold">
            <Activity className="h-2.5 w-2.5" />
            <span>Height</span>
          </div>
          <span className="text-[11px] font-mono text-foreground tabular-nums font-bold">#{blockHeight.toLocaleString()}</span>
        </div>

        <div className="h-8 w-px bg-border/50 hidden xl:block mx-1" />

        {!walletAddress ? (
          <Dialog open={isWalletModalOpen} onOpenChange={setIsWalletModalOpen}>
            <DialogTrigger asChild>
              <Button 
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold px-4 h-9 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-95"
              >
                <Wallet className="h-3.5 w-3.5 mr-2" />
                Connect Wallet
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-card border-border shadow-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-xl">
                  <Hexagon className="h-5 w-5 text-primary" fill="currentColor" fillOpacity={0.2} />
                  Protocol Native Wallet
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  Access the Protocol ecosystem using our high-performance native wallet.
                </DialogDescription>
              </DialogHeader>

              {step === 1 ? (
                <div className="grid gap-4 py-4">
                  <Button 
                    onClick={generateNativeWallet}
                    variant="outline" 
                    className="h-16 flex flex-col items-center justify-center gap-1 border-primary/20 bg-primary/5 hover:bg-primary/10 hover:border-primary/40 transition-all"
                  >
                    <span className="text-xs font-bold flex items-center gap-2">
                      <RefreshCcw className="h-3 w-3" /> Create New Wallet
                    </span>
                    <span className="text-[10px] text-muted-foreground font-normal">Generate a secure 12-word seed phrase</span>
                  </Button>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border/50" /></div>
                    <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-card px-2 text-muted-foreground">or</span></div>
                  </div>

                  <div className="grid gap-2">
                    <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1">Import Existing</label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                      <Input 
                        placeholder="Enter your 12-word seed phrase..." 
                        className="pl-9 h-10 text-xs bg-secondary/50 border-border/50 focus-visible:ring-primary/30"
                      />
                    </div>
                    <Button onClick={finalizeNativeWallet} className="mt-1 h-9 text-xs font-bold">Import & Connect</Button>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4 py-4">
                  <div className="bg-secondary/50 rounded-xl p-4 border border-border/50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold uppercase text-primary tracking-widest flex items-center gap-1.5">
                        <ShieldCheck className="h-3 w-3" /> Recovery Phrase
                      </span>
                      <span className="text-[9px] text-muted-foreground bg-background px-2 py-0.5 rounded-full border border-border/50">12 Words</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {mnemonic.map((word, i) => (
                        <div key={i} className="flex items-center gap-2 bg-background border border-border/30 rounded-lg px-2 py-1.5 shadow-sm">
                          <span className="text-[9px] text-muted-foreground font-mono w-3">{i + 1}</span>
                          <span className="text-xs font-bold text-foreground">{word}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] text-center text-destructive/80 font-medium px-4 leading-relaxed">
                    ⚠️ Never share your recovery phrase. Anyone with these words can access your PROTO assets.
                  </p>
                  <Button onClick={finalizeNativeWallet} className="h-10 text-xs font-bold bg-primary hover:bg-primary/90">
                    I've backed it up, Connect!
                  </Button>
                </div>
              )}
              
              <DialogFooter className="sm:justify-start">
                <p className="text-[9px] text-muted-foreground leading-relaxed italic">
                  * This wallet is secured by the Protocol's native BLS12-381 cryptography and is compatible with the protocol-cli tool.
                </p>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-9 gap-2 border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-all px-3 rounded-lg shadow-sm group">
                <div className="h-2 w-2 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                <span className="text-xs font-mono font-bold text-foreground">
                  {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 mt-2 bg-card border-border shadow-xl animate-in fade-in zoom-in-95 duration-200">
              <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Connected Account</DropdownMenuLabel>
              <div className="px-2 py-1.5">
                <p className="text-xs font-mono text-foreground truncate bg-secondary/50 p-2 rounded border border-border/50">
                  {walletAddress}
                </p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={copyAddress} className="gap-2 cursor-pointer text-xs font-medium">
                <Copy className="h-3.5 w-3.5" /> Copy Address
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 cursor-pointer text-xs font-medium">
                <ExternalLink className="h-3.5 w-3.5" /> View on Explorer
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={disconnectWallet} className="gap-2 cursor-pointer text-xs font-bold text-destructive hover:text-destructive hover:bg-destructive/10">
                <LogOut className="h-3.5 w-3.5" /> Disconnect
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
