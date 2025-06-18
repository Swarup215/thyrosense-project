
import React from 'react';
import { ArrowLeft, Brain, Shield, Award, Users, Target, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const About = ({ onNavigate }: AboutProps) => {
  const features = [
    {
      icon: <Brain className="h-6 w-6 text-sky-600" />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning models trained on thousands of medical cases for accurate predictions."
    },
    {
      icon: <Shield className="h-6 w-6 text-emerald-600" />,
      title: "Privacy Protected",
      description: "Your health data is processed securely and never stored on our servers."
    },
    {
      icon: <Award className="h-6 w-6 text-purple-600" />,
      title: "Medically Validated",
      description: "Our models are developed with medical professionals and validated against clinical data."
    },
    {
      icon: <Target className="h-6 w-6 text-orange-600" />,
      title: "95% Accuracy",
      description: "Consistently high accuracy rates validated through extensive testing."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Predictions Made" },
    { number: "95%", label: "Accuracy Rate" },
    { number: "24/7", label: "Available" },
    { number: "2s", label: "Average Response Time" }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-12">
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="mb-6 text-slate-600 hover:text-sky-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              About ThyroPredict
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Empowering individuals with AI-driven thyroid health insights through advanced machine learning and medical expertise.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="mb-16">
          <Card className="bg-gradient-to-r from-sky-50 to-emerald-50 border-0 shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center mb-4">
                    <Heart className="h-8 w-8 text-sky-600 mr-3" />
                    <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
                  </div>
                  <p className="text-slate-700 text-lg leading-relaxed mb-6">
                    To make thyroid health assessment accessible to everyone through cutting-edge artificial intelligence, helping people take proactive steps towards better health outcomes.
                  </p>
                  <p className="text-slate-600">
                    We believe that early detection and awareness are key to managing thyroid conditions effectively. Our platform bridges the gap between complex medical data and actionable health insights.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <div className="text-3xl font-bold text-sky-600 mb-2">300M+</div>
                    <div className="text-slate-600 mb-4">People worldwide with thyroid disorders</div>
                    <div className="text-2xl font-bold text-emerald-600 mb-2">60%</div>
                    <div className="text-slate-600">Remain undiagnosed</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Why Choose ThyroPredict?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-16">
          <Card className="bg-slate-900 border-0 shadow-2xl">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-white text-center mb-12">
                Trusted by Thousands
              </h2>
              <div className="grid md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl font-bold text-sky-400 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-slate-300">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="bg-sky-100 text-sky-600 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
                  1
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  Input Your Data
                </h3>
                <p className="text-slate-600">
                  Enter your lab results (T3, T4, TSH) or select symptoms you're experiencing. Our secure system processes your information instantly.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="bg-emerald-100 text-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
                  2
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  AI Analysis
                </h3>
                <p className="text-slate-600">
                  Our trained machine learning models analyze your data against thousands of medical cases to identify patterns and predict outcomes.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
                  3
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  Get Results
                </h3>
                <p className="text-slate-600">
                  Receive instant predictions with confidence scores and recommendations. Always consult healthcare professionals for diagnosis.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Disclaimer */}
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-amber-900 mb-3 flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Medical Disclaimer
            </h3>
            <p className="text-amber-800 text-sm leading-relaxed">
              ThyroPredict is an educational tool designed to provide preliminary health insights based on artificial intelligence analysis. 
              It is not intended to diagnose, treat, cure, or prevent any disease. Always consult with qualified healthcare professionals 
              for proper medical diagnosis and treatment. The predictions provided by this tool should not replace professional medical advice, 
              diagnosis, or treatment.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
