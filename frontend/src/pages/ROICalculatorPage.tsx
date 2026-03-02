import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calculator, TrendingUp, DollarSign, Users } from 'lucide-react';

export default function ROICalculatorPage() {
  const [inputs, setInputs] = useState({
    numberOfHires: 10,
    averageSalary: 75000,
    trainingCostPerHire: 5000,
    timeToProductivity: 6,
    retentionRate: 85
  });

  const [results, setResults] = useState({
    totalInvestment: 0,
    projectedRevenue: 0,
    roi: 0,
    breakEvenMonths: 0
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = 'smooth';

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.fade-in-section');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    calculateROI();
  }, [inputs]);

  const calculateROI = () => {
    const totalInvestment = inputs.numberOfHires * (inputs.averageSalary + inputs.trainingCostPerHire);
    const averageRevenuePerRep = inputs.averageSalary * 3;
    const projectedRevenue = inputs.numberOfHires * averageRevenuePerRep * (inputs.retentionRate / 100);
    const roi = ((projectedRevenue - totalInvestment) / totalInvestment) * 100;
    const breakEvenMonths = inputs.timeToProductivity + 3;

    setResults({
      totalInvestment,
      projectedRevenue,
      roi,
      breakEvenMonths
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setInputs(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/assets/generated/roi-calculator-chart.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/95" />
        </div>

        <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-black flex items-center justify-center">
                  <Calculator className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                ROI{' '}
                <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Calculator
                </span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium animate-fade-in-delay-1">
              Calculate the return on investment for building your sales team with Shift Group talent.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Input Form */}
              <div className="fade-in-section">
                <div className="p-8 rounded-2xl border-2 border-border bg-background space-y-6">
                  <h2 className="text-3xl font-black mb-6">
                    Your{' '}
                    <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                      Inputs
                    </span>
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="numberOfHires" className="text-base font-bold mb-2 block">
                        Number of Hires
                      </Label>
                      <Input
                        id="numberOfHires"
                        type="number"
                        value={inputs.numberOfHires}
                        onChange={(e) => handleInputChange('numberOfHires', e.target.value)}
                        className="text-lg"
                      />
                    </div>

                    <div>
                      <Label htmlFor="averageSalary" className="text-base font-bold mb-2 block">
                        Average Salary ($)
                      </Label>
                      <Input
                        id="averageSalary"
                        type="number"
                        value={inputs.averageSalary}
                        onChange={(e) => handleInputChange('averageSalary', e.target.value)}
                        className="text-lg"
                      />
                    </div>

                    <div>
                      <Label htmlFor="trainingCostPerHire" className="text-base font-bold mb-2 block">
                        Training Cost Per Hire ($)
                      </Label>
                      <Input
                        id="trainingCostPerHire"
                        type="number"
                        value={inputs.trainingCostPerHire}
                        onChange={(e) => handleInputChange('trainingCostPerHire', e.target.value)}
                        className="text-lg"
                      />
                    </div>

                    <div>
                      <Label htmlFor="timeToProductivity" className="text-base font-bold mb-2 block">
                        Time to Productivity (months)
                      </Label>
                      <Input
                        id="timeToProductivity"
                        type="number"
                        value={inputs.timeToProductivity}
                        onChange={(e) => handleInputChange('timeToProductivity', e.target.value)}
                        className="text-lg"
                      />
                    </div>

                    <div>
                      <Label htmlFor="retentionRate" className="text-base font-bold mb-2 block">
                        Expected Retention Rate (%)
                      </Label>
                      <Input
                        id="retentionRate"
                        type="number"
                        value={inputs.retentionRate}
                        onChange={(e) => handleInputChange('retentionRate', e.target.value)}
                        className="text-lg"
                        min="0"
                        max="100"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="fade-in-section space-y-6">
                <div className="p-8 rounded-2xl border-2 border-border bg-background">
                  <h2 className="text-3xl font-black mb-6">
                    Your{' '}
                    <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                      Results
                    </span>
                  </h2>

                  <div className="space-y-6">
                    <div className="p-6 rounded-xl bg-gradient-to-br from-blue-600/10 to-black/10 border border-blue-600/20">
                      <div className="flex items-center gap-3 mb-2">
                        <DollarSign className="w-6 h-6 text-blue-600" />
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                          Total Investment
                        </p>
                      </div>
                      <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                        {formatCurrency(results.totalInvestment)}
                      </p>
                    </div>

                    <div className="p-6 rounded-xl bg-gradient-to-br from-blue-600/10 to-black/10 border border-blue-600/20">
                      <div className="flex items-center gap-3 mb-2">
                        <TrendingUp className="w-6 h-6 text-blue-600" />
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                          Projected Revenue
                        </p>
                      </div>
                      <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                        {formatCurrency(results.projectedRevenue)}
                      </p>
                    </div>

                    <div className="p-6 rounded-xl bg-gradient-to-br from-blue-600/10 to-black/10 border border-blue-600/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Calculator className="w-6 h-6 text-blue-600" />
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                          Return on Investment
                        </p>
                      </div>
                      <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                        {results.roi.toFixed(1)}%
                      </p>
                    </div>

                    <div className="p-6 rounded-xl bg-gradient-to-br from-blue-600/10 to-black/10 border border-blue-600/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Users className="w-6 h-6 text-blue-600" />
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                          Break-Even Timeline
                        </p>
                      </div>
                      <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                        {results.breakEvenMonths} months
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-muted/50 border border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Note:</strong> These calculations are estimates based on industry averages and your inputs. Actual results may vary based on your specific business model, market conditions, and individual performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url(/assets/generated/tech-network-blue.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black">
              Ready to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                Get Started?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Let's discuss how Shift Group can help you build a high-performing sales team that delivers exceptional ROI.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 font-bold group min-w-[250px]"
                onClick={() => window.location.href = '/contact'}
              >
                Contact Us
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 font-bold min-w-[250px]"
                onClick={() => window.location.href = '/companies'}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
