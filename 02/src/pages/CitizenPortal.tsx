import { useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Receipt,
  Scale,
  FileText,
  TrendingUp,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import {
  useCitizenParcels,
  useCitizenPayments,
  useCitizenTaxAssessments,
} from "@/hooks/useCitizenData";
import { ValueAppreciationChart, TaxAllocationChart } from "@/components/dashboard/CitizenCharts";

export default function CitizenPortal() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const { data: parcels } = useCitizenParcels();
  const { data: payments } = useCitizenPayments();
  const { data: taxAssessments } = useCitizenTaxAssessments();

  const formatCurrency = (amount: number) => `ETB ${amount.toLocaleString()}`;

  const totalTaxDue = taxAssessments
    ?.filter((t: any) => t.status === "pending" || t.status === "overdue")
    .reduce((acc: number, curr: any) => acc + Number(curr.total_due), 0) || 0;

  const totalPaid = payments
    ?.reduce((acc: number, curr: any) => acc + Number(curr.amount), 0) || 0;

  const quickLinks = [
    {
      title: "My Properties",
      desc: "View land parcels & GIS maps",
      icon: MapPin,
      path: "/my-properties",
      color: "blue",
      count: parcels?.length || 0
    },
    {
      title: "Tax & Payments",
      desc: "Settle dues & view history",
      icon: Receipt,
      path: "/my-payments",
      color: "emerald",
      amount: formatCurrency(totalTaxDue)
    },
    {
      title: "Dispute Center",
      desc: "Legal cases & resolution",
      icon: Scale,
      path: "/my-disputes",
      color: "amber",
      count: 1 // Mock or fetch active disputes
    },
    {
      title: "Digital Vault",
      desc: "Retrieve certified documents",
      icon: FileText,
      path: "/my-documents",
      color: "purple"
    }
  ];

  return (
    <MainLayout
      title="Citizen Overview"
      subtitle="Your central command center for land and municipal affairs"
    >
      <div className="space-y-10 animate-fade-in">
        {/* Hero Welcome Section */}
        <div className="relative rounded-[3rem] bg-slate-900 p-12 text-white overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-20 opacity-10 rotate-12">
            <ShieldCheck size={240} />
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/20 border border-brand-gold/30 text-brand-gold text-[10px] font-black tracking-widest uppercase mb-6">
              <Zap size={14} />
              Live Municipal Status
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Welcome back, <span className="text-brand-gold">{profile?.full_name?.split(' ')[0] || "Citizen"}</span>
            </h1>
            <p className="text-brand-light/60 text-lg font-medium leading-relaxed">
              Your property records are up to date. You have {parcels?.length || 0} registered assets spanning {parcels?.reduce((acc: number, p: any) => acc + (p.area_sqm || 0), 0).toLocaleString()} square meters of land.
            </p>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => (
            <Card
              key={link.title}
              className="group rounded-[2.5rem] border-border bg-card hover:border-primary/40 hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden relative animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => navigate(link.path)}
            >
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-colors
                  ${link.color === 'blue' ? 'bg-blue-500/10 text-blue-600 group-hover:bg-blue-500 group-hover:text-white' : ''}
                  ${link.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white' : ''}
                  ${link.color === 'amber' ? 'bg-amber-500/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-white' : ''}
                  ${link.color === 'purple' ? 'bg-purple-500/10 text-purple-600 group-hover:bg-purple-500 group-hover:text-white' : ''}
                `}>
                  <link.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-1">{link.title}</h3>
                <p className="text-sm text-muted-foreground font-medium mb-6">{link.desc}</p>

                <div className="flex items-center justify-between mt-auto">
                  {link.count !== undefined && (
                    <div className="px-3 py-1 rounded-full bg-muted text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      {link.count} items
                    </div>
                  )}
                  {link.amount !== undefined && (link.amount !== 'ETB 0') && (
                    <div className="px-3 py-1 rounded-full bg-rose-500/10 text-[10px] font-black uppercase tracking-widest text-rose-600 border border-rose-500/20">
                      {link.amount} DUE
                    </div>
                  )}
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all ml-auto">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ValueAppreciationChart />
          <TaxAllocationChart />
        </div>

        {/* Support Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="rounded-[3rem] border-border bg-primary/5 p-10 flex flex-col items-center text-center justify-center lg:col-span-1">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-xl font-black text-foreground mb-4">Need Official Help?</h3>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-8 px-4">
              If you have questions regarding your properties or taxation, you can message a case officer directly.
            </p>
            <Button className="w-full rounded-2xl h-14 font-black shadow-xl shadow-primary/20">
              Start Direct Inquiry
            </Button>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
