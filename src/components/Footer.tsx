
import React from 'react';
import { Activity, Mail, Phone, MapPin, Shield, FileText, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'lab-reports', label: 'Lab Reports' },
    { id: 'symptoms', label: 'Symptoms' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-sky-500 to-emerald-500 p-2 rounded-xl">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">ThyroPredict</h3>
                <p className="text-sm text-slate-400">AI Health Assistant</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Empowering individuals with AI-driven thyroid health insights through advanced machine learning and medical expertise.
            </p>
            <div className="flex items-center text-sm text-slate-400">
              <Heart className="h-4 w-4 mr-2 text-red-400" />
              Made with care for your health
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-300 hover:text-sky-400 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-slate-300">
                <Mail className="h-4 w-4 mr-3 text-sky-400" />
                support@thyropredict.com
              </li>
              <li className="flex items-center text-slate-300">
                <Phone className="h-4 w-4 mr-3 text-emerald-400" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start text-slate-300">
                <MapPin className="h-4 w-4 mr-3 mt-0.5 text-purple-400" />
                <span>123 Health Tech Ave<br />San Francisco, CA 94105</span>
              </li>
            </ul>
          </div>

          {/* Legal & Trust */}
          <div>
            <h4 className="font-semibold text-white mb-4">Trust & Safety</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-slate-300">
                <Shield className="h-4 w-4 mr-3 text-emerald-400" />
                Privacy Protected
              </li>
              <li className="flex items-center text-slate-300">
                <FileText className="h-4 w-4 mr-3 text-sky-400" />
                Medical Disclaimer
              </li>
              <li className="text-slate-300">
                95% Accuracy Rate
              </li>
              <li className="text-slate-300">
                24/7 Available
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-slate-400">
              © {currentYear} ThyroPredict. All rights reserved.
            </div>
            <div className="text-xs text-slate-500 max-w-md text-center">
              This tool provides preliminary health insights and should not replace professional medical advice, diagnosis, or treatment.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
