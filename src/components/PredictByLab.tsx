
import React, { useState } from 'react';
import { ArrowLeft, FileText, TrendingUp, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface PredictByLabProps {
  onNavigate: (page: string) => void;
}

const PredictByLab = ({ onNavigate }: PredictByLabProps) => {
  const [formData, setFormData] = useState({
    t3: '',
    t4: '',
    tsh: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    prediction: string;
    confidence: number;
    message: string;
    type: 'normal' | 'hypo' | 'hyper';
  } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.t3 || isNaN(Number(formData.t3)) || Number(formData.t3) <= 0) {
      newErrors.t3 = 'Please enter a valid T3 value';
    }
    if (!formData.t4 || isNaN(Number(formData.t4)) || Number(formData.t4) <= 0) {
      newErrors.t4 = 'Please enter a valid T4 value';
    }
    if (!formData.tsh || isNaN(Number(formData.tsh)) || Number(formData.tsh) <= 0) {
      newErrors.tsh = 'Please enter a valid TSH value';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setResult(null);

    // Simulate API call to Flask backend
    setTimeout(() => {
      // Mock prediction logic based on typical thyroid ranges
      const t3 = Number(formData.t3);
      const t4 = Number(formData.t4);
      const tsh = Number(formData.tsh);

      let prediction = 'Normal';
      let confidence = 85;
      let message = 'Your thyroid hormone levels appear to be within the normal range.';
      let type: 'normal' | 'hypo' | 'hyper' = 'normal';

      // Simplified prediction logic (in real app, this would be ML model)
      if (tsh > 4.5) {
        prediction = 'Hypothyroidism';
        type = 'hypo';
        confidence = 88;
        message = 'Your TSH levels suggest possible hypothyroidism. Please consult with your healthcare provider.';
      } else if (tsh < 0.5) {
        prediction = 'Hyperthyroidism';
        type = 'hyper';
        confidence = 92;
        message = 'Your TSH levels suggest possible hyperthyroidism. Please consult with your healthcare provider.';
      } else if (t3 < 80 || t4 < 4.5) {
        prediction = 'Hypothyroidism';
        type = 'hypo';
        confidence = 82;
        message = 'Your T3/T4 levels suggest possible hypothyroidism. Please consult with your healthcare provider.';
      } else if (t3 > 200 || t4 > 12) {
        prediction = 'Hyperthyroidism';
        type = 'hyper';
        confidence = 87;
        message = 'Your T3/T4 levels suggest possible hyperthyroidism. Please consult with your healthcare provider.';
      }

      setResult({ prediction, confidence, message, type });
      setIsLoading(false);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getResultColor = (type: string) => {
    switch (type) {
      case 'normal': return 'border-emerald-200 bg-emerald-50';
      case 'hypo': return 'border-orange-200 bg-orange-50';
      case 'hyper': return 'border-red-200 bg-red-50';
      default: return 'border-slate-200 bg-slate-50';
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'normal': return <CheckCircle2 className="h-6 w-6 text-emerald-600" />;
      case 'hypo': case 'hyper': return <AlertCircle className="h-6 w-6 text-orange-600" />;
      default: return <TrendingUp className="h-6 w-6 text-slate-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="mb-4 text-slate-600 hover:text-sky-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-sky-100 p-2 rounded-lg">
              <FileText className="h-6 w-6 text-sky-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Lab Report Prediction</h1>
              <p className="text-slate-600">Enter your thyroid hormone levels for AI-powered analysis</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Card */}
          <Card className="bg-white shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-xl text-slate-900">Enter Lab Values</CardTitle>
              <p className="text-sm text-slate-600">
                Please enter your recent thyroid hormone test results
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="t3" className="text-sm font-medium text-slate-700">
                      T3 (Triiodothyronine) - ng/dL
                    </Label>
                    <Input
                      id="t3"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 120"
                      value={formData.t3}
                      onChange={(e) => handleInputChange('t3', e.target.value)}
                      className={`mt-1 ${errors.t3 ? 'border-red-300 focus:border-red-500' : ''}`}
                    />
                    {errors.t3 && <p className="text-red-500 text-xs mt-1">{errors.t3}</p>}
                    <p className="text-xs text-slate-500 mt-1">Normal range: 80-200 ng/dL</p>
                  </div>

                  <div>
                    <Label htmlFor="t4" className="text-sm font-medium text-slate-700">
                      T4 (Thyroxine) - μg/dL
                    </Label>
                    <Input
                      id="t4"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 8.5"
                      value={formData.t4}
                      onChange={(e) => handleInputChange('t4', e.target.value)}
                      className={`mt-1 ${errors.t4 ? 'border-red-300 focus:border-red-500' : ''}`}
                    />
                    {errors.t4 && <p className="text-red-500 text-xs mt-1">{errors.t4}</p>}
                    <p className="text-xs text-slate-500 mt-1">Normal range: 4.5-12.0 μg/dL</p>
                  </div>

                  <div>
                    <Label htmlFor="tsh" className="text-sm font-medium text-slate-700">
                      TSH (Thyroid Stimulating Hormone) - mIU/L
                    </Label>
                    <Input
                      id="tsh"
                      type="number"
                      step="0.01"
                      placeholder="e.g., 2.5"
                      value={formData.tsh}
                      onChange={(e) => handleInputChange('tsh', e.target.value)}
                      className={`mt-1 ${errors.tsh ? 'border-red-300 focus:border-red-500' : ''}`}
                    />
                    {errors.tsh && <p className="text-red-500 text-xs mt-1">{errors.tsh}</p>}
                    <p className="text-xs text-slate-500 mt-1">Normal range: 0.5-4.5 mIU/L</p>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white py-3 font-semibold rounded-lg transition-all duration-300"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Get Prediction
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Result Card */}
          <div className="space-y-6">
            {/* Information Card */}
            <Card className="bg-sky-50 border-sky-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-sky-900 mb-3">How it works</h3>
                <ul className="space-y-2 text-sm text-sky-800">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-sky-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    Enter your lab test values for T3, T4, and TSH
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-sky-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    Our AI model analyzes the hormone levels
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-sky-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    Receive instant prediction with confidence score
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Results */}
            {result && (
              <Card className={`border-2 ${getResultColor(result.type)} shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    {getResultIcon(result.type)}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        Prediction: {result.prediction}
                      </h3>
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700">Confidence</span>
                          <span className="text-sm font-bold text-slate-900">{result.confidence}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-sky-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${result.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-slate-700 mb-4">{result.message}</p>
                      
                      {result.type !== 'normal' && (
                        <Alert>
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription className="text-sm">
                            This is a preliminary assessment. Please consult with a healthcare professional for proper diagnosis and treatment.
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictByLab;
