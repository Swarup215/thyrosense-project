
import React, { useState } from 'react';
import { ArrowLeft, Stethoscope, TrendingUp, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface PredictBySymptomsProps {
  onNavigate: (page: string) => void;
}

const PredictBySymptoms = ({ onNavigate }: PredictBySymptomsProps) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    prediction: string;
    confidence: number;
    message: string;
    type: 'normal' | 'hypo' | 'hyper';
  } | null>(null);

  const symptoms = [
    // Hypothyroidism symptoms
    { id: 'fatigue', label: 'Fatigue or tiredness', category: 'hypo' },
    { id: 'weight_gain', label: 'Unexplained weight gain', category: 'hypo' },
    { id: 'cold_intolerance', label: 'Feeling cold frequently', category: 'hypo' },
    { id: 'dry_skin', label: 'Dry skin', category: 'hypo' },
    { id: 'hair_loss', label: 'Hair loss or thinning', category: 'hypo' },
    { id: 'constipation', label: 'Constipation', category: 'hypo' },
    { id: 'muscle_weakness', label: 'Muscle weakness', category: 'hypo' },
    { id: 'depression', label: 'Depression or mood changes', category: 'hypo' },
    { id: 'memory_problems', label: 'Memory problems', category: 'hypo' },
    { id: 'slow_heart_rate', label: 'Slow heart rate', category: 'hypo' },

    // Hyperthyroidism symptoms
    { id: 'rapid_heartbeat', label: 'Rapid or irregular heartbeat', category: 'hyper' },
    { id: 'weight_loss', label: 'Unexplained weight loss', category: 'hyper' },
    { id: 'heat_intolerance', label: 'Feeling hot frequently', category: 'hyper' },
    { id: 'sweating', label: 'Excessive sweating', category: 'hyper' },
    { id: 'anxiety', label: 'Anxiety or nervousness', category: 'hyper' },
    { id: 'tremors', label: 'Hand tremors', category: 'hyper' },
    { id: 'irritability', label: 'Irritability', category: 'hyper' },
    { id: 'sleep_problems', label: 'Difficulty sleeping', category: 'hyper' },
    { id: 'frequent_bowel', label: 'Frequent bowel movements', category: 'hyper' },
    { id: 'muscle_weakness_hyper', label: 'Muscle weakness (especially in thighs)', category: 'hyper' },

    // General symptoms
    { id: 'neck_swelling', label: 'Neck swelling or goiter', category: 'general' },
    { id: 'menstrual_changes', label: 'Menstrual irregularities', category: 'general' },
  ];

  const handleSymptomChange = (symptomId: string, checked: boolean) => {
    setSelectedSymptoms(prev => 
      checked 
        ? [...prev, symptomId]
        : prev.filter(id => id !== symptomId)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedSymptoms.length === 0) {
      alert('Please select at least one symptom');
      return;
    }
    
    setIsLoading(true);
    setResult(null);

    // Simulate API call to Flask backend
    setTimeout(() => {
      // Mock prediction logic based on symptom patterns
      const hypoSymptoms = selectedSymptoms.filter(id => 
        symptoms.find(s => s.id === id)?.category === 'hypo'
      );
      const hyperSymptoms = selectedSymptoms.filter(id => 
        symptoms.find(s => s.id === id)?.category === 'hyper'
      );

      let prediction = 'Normal';
      let confidence = 75;
      let message = 'Based on your symptoms, your thyroid function appears normal. However, consider consulting a healthcare provider if symptoms persist.';
      let type: 'normal' | 'hypo' | 'hyper' = 'normal';

      if (hypoSymptoms.length > hyperSymptoms.length && hypoSymptoms.length >= 3) {
        prediction = 'Hypothyroidism';
        type = 'hypo';
        confidence = Math.min(85, 65 + hypoSymptoms.length * 4);
        message = 'Your symptoms suggest possible hypothyroidism. Please consult with your healthcare provider for proper testing and diagnosis.';
      } else if (hyperSymptoms.length > hypoSymptoms.length && hyperSymptoms.length >= 3) {
        prediction = 'Hyperthyroidism';
        type = 'hyper';
        confidence = Math.min(88, 65 + hyperSymptoms.length * 4);
        message = 'Your symptoms suggest possible hyperthyroidism. Please consult with your healthcare provider for proper testing and diagnosis.';
      } else if (hypoSymptoms.length >= 2 || hyperSymptoms.length >= 2) {
        if (hypoSymptoms.length > hyperSymptoms.length) {
          prediction = 'Possible Hypothyroidism';
          type = 'hypo';
          confidence = 72;
        } else {
          prediction = 'Possible Hyperthyroidism';
          type = 'hyper';
          confidence = 74;
        }
        message = 'Some of your symptoms may be related to thyroid dysfunction. Consider consulting with your healthcare provider for evaluation.';
      }

      setResult({ prediction, confidence, message, type });
      setIsLoading(false);
    }, 2000);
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

  const groupedSymptoms = {
    hypo: symptoms.filter(s => s.category === 'hypo'),
    hyper: symptoms.filter(s => s.category === 'hyper'),
    general: symptoms.filter(s => s.category === 'general')
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            <div className="bg-emerald-100 p-2 rounded-lg">
              <Stethoscope className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Symptom-Based Prediction</h1>
              <p className="text-slate-600">Select symptoms you're experiencing for AI analysis</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Symptoms Selection */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Hypothyroidism Symptoms */}
                <Card className="bg-white shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="text-lg text-slate-900 flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                      Hypothyroidism Symptoms
                    </CardTitle>
                    <p className="text-sm text-slate-600">Underactive thyroid symptoms</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {groupedSymptoms.hypo.map((symptom) => (
                      <div key={symptom.id} className="flex items-center space-x-3">
                        <Checkbox
                          id={symptom.id}
                          checked={selectedSymptoms.includes(symptom.id)}
                          onCheckedChange={(checked) => handleSymptomChange(symptom.id, checked as boolean)}
                        />
                        <label
                          htmlFor={symptom.id}
                          className="text-sm text-slate-700 cursor-pointer"
                        >
                          {symptom.label}
                        </label>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Hyperthyroidism Symptoms */}
                <Card className="bg-white shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="text-lg text-slate-900 flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                      Hyperthyroidism Symptoms
                    </CardTitle>
                    <p className="text-sm text-slate-600">Overactive thyroid symptoms</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {groupedSymptoms.hyper.map((symptom) => (
                      <div key={symptom.id} className="flex items-center space-x-3">
                        <Checkbox
                          id={symptom.id}
                          checked={selectedSymptoms.includes(symptom.id)}
                          onCheckedChange={(checked) => handleSymptomChange(symptom.id, checked as boolean)}
                        />
                        <label
                          htmlFor={symptom.id}
                          className="text-sm text-slate-700 cursor-pointer"
                        >
                          {symptom.label}
                        </label>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* General Symptoms */}
              <Card className="bg-white shadow-lg border-0 mb-6">
                <CardHeader>
                  <CardTitle className="text-lg text-slate-900 flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                    General Symptoms
                  </CardTitle>
                  <p className="text-sm text-slate-600">Common thyroid-related symptoms</p>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {groupedSymptoms.general.map((symptom) => (
                      <div key={symptom.id} className="flex items-center space-x-3">
                        <Checkbox
                          id={symptom.id}
                          checked={selectedSymptoms.includes(symptom.id)}
                          onCheckedChange={(checked) => handleSymptomChange(symptom.id, checked as boolean)}
                        />
                        <label
                          htmlFor={symptom.id}
                          className="text-sm text-slate-700 cursor-pointer"
                        >
                          {symptom.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                disabled={isLoading || selectedSymptoms.length === 0}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 font-semibold rounded-lg transition-all duration-300"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing Symptoms...
                  </>
                ) : (
                  <>
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Analyze Symptoms ({selectedSymptoms.length} selected)
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Results Sidebar */}
          <div className="space-y-6">
            {/* Information Card */}
            <Card className="bg-emerald-50 border-emerald-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-emerald-900 mb-3">Important Note</h3>
                <p className="text-sm text-emerald-800 mb-4">
                  This tool provides preliminary assessment based on symptoms. It should not replace professional medical diagnosis.
                </p>
                <ul className="space-y-2 text-sm text-emerald-800">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    Select all symptoms you're experiencing
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    AI analyzes symptom patterns
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    Always consult a healthcare provider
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
                        Assessment: {result.prediction}
                      </h3>
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700">Confidence</span>
                          <span className="text-sm font-bold text-slate-900">{result.confidence}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${result.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-slate-700 mb-4">{result.message}</p>
                      
                      <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-sm">
                          This assessment is based on symptom patterns and should not replace professional medical evaluation. Please consult with a healthcare provider for proper diagnosis.
                        </AlertDescription>
                      </Alert>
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

export default PredictBySymptoms;
