
import React, { useState } from 'react';
import { ArrowLeft, Mail, MessageSquare, Send, MapPin, Phone, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface ContactProps {
  onNavigate: (page: string) => void;
}

const Contact = ({ onNavigate }: ContactProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5 text-sky-600" />,
      title: "Email Us",
      content: "support@thyropredict.com",
      description: "We'll respond within 24 hours"
    },
    {
      icon: <Phone className="h-5 w-5 text-emerald-600" />,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      description: "Mon-Fri, 9AM-6PM EST"
    },
    {
      icon: <MapPin className="h-5 w-5 text-purple-600" />,
      title: "Visit Us",
      content: "123 Health Tech Ave",
      description: "San Francisco, CA 94105"
    },
    {
      icon: <Clock className="h-5 w-5 text-orange-600" />,
      title: "Support Hours",
      content: "24/7 Online Support",
      description: "Always here to help"
    }
  ];

  const faqs = [
    {
      question: "How accurate are the predictions?",
      answer: "Our AI models achieve 95% accuracy based on extensive validation against clinical data. However, these are preliminary assessments and should not replace professional medical diagnosis."
    },
    {
      question: "Is my health data secure?",
      answer: "Yes, we prioritize your privacy. All data is processed securely and is never stored on our servers. We comply with healthcare data protection standards."
    },
    {
      question: "Can I use this tool for diagnosis?",
      answer: "No, ThyroPredict is an educational and screening tool. It provides insights that may help you discuss your health with a healthcare provider, but should never replace professional medical diagnosis."
    },
    {
      question: "What should I do after getting results?",
      answer: "If the prediction suggests thyroid dysfunction, we recommend consulting with your healthcare provider for proper testing, diagnosis, and treatment planning."
    }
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
              Get in Touch
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Have questions about ThyroPredict? We're here to help you understand your thyroid health better.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900 flex items-center">
                  <MessageSquare className="h-6 w-6 text-sky-600 mr-3" />
                  Send us a Message
                </CardTitle>
                <p className="text-slate-600">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <Alert className="mb-6">
                    <Send className="h-4 w-4" />
                    <AlertDescription>
                      Thank you for your message! We'll get back to you within 24 hours.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium text-slate-700">
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-sm font-medium text-slate-700">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        type="text"
                        placeholder="What can we help you with?"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-slate-700">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us more about your question or concern..."
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        required
                        className="mt-1 min-h-[120px]"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-sky-500 hover:bg-sky-600 text-white py-3 font-semibold rounded-lg transition-all duration-300"
                    >
                      {isSubmitting ? (
                        <>
                          <Send className="h-4 w-4 mr-2 animate-pulse" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-slate-900">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-slate-50 p-2 rounded-lg">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900">{info.title}</h4>
                      <p className="text-slate-700">{info.content}</p>
                      <p className="text-sm text-slate-500">{info.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-sky-50 to-emerald-50 border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-3">
                  Need Immediate Help?
                </h3>
                <p className="text-slate-700 text-sm mb-4">
                  For urgent health concerns, please contact your healthcare provider or emergency services immediately.
                </p>
                <p className="text-xs text-slate-600">
                  ThyroPredict is not intended for emergency medical situations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
