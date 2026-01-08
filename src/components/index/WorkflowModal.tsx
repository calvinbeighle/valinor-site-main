
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Mail, FileText, CheckCircle, Database, Bell, AlertTriangle, Zap, Upload, Shield, Truck } from 'lucide-react';

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface WorkflowData {
  [key: string]: {
    title: string;
    industry: string;
    steps: WorkflowStep[];
  };
}

const workflowData: WorkflowData = {
  'maritime-port': {
    title: 'Port Call Document Handling',
    industry: 'Maritime',
    steps: [
      {
        id: 'trigger',
        title: 'Email Arrival Trigger',
        description: 'Port agent emails arrive with vessel arrival documents and customs paperwork.',
        icon: Mail,
        color: 'text-blue-400'
      },
      {
        id: 'extraction',
        title: 'Document Data Extraction',
        description: 'V•PULSE extracts vessel details, cargo manifests, and compliance certificates from PDFs.',
        icon: FileText,
        color: 'text-emerald-400'
      },
      {
        id: 'validation',
        title: 'Compliance Validation',
        description: 'System checks for required certifications, cargo declarations, and port authority requirements.',
        icon: CheckCircle,
        color: 'text-green-400'
      },
      {
        id: 'system-update',
        title: 'Port Management System Update',
        description: 'Vessel schedules, berth assignments, and cargo details are automatically updated in the port system.',
        icon: Database,
        color: 'text-indigo-400'
      },
      {
        id: 'communication',
        title: 'Stakeholder Notification',
        description: 'Port authority, customs officials, and logistics teams receive automated notifications.',
        icon: Bell,
        color: 'text-yellow-400'
      },
      {
        id: 'exception',
        title: 'Exception Handling',
        description: 'Missing documents or compliance issues trigger approval workflows with digital signatures.',
        icon: AlertTriangle,
        color: 'text-red-400'
      }
    ]
  },
  'pharma-sds': {
    title: 'SDS Compliance Distribution',
    industry: 'Pharmaceutical',
    steps: [
      {
        id: 'trigger',
        title: 'SDS Upload Trigger',
        description: 'New or updated Safety Data Sheets are uploaded to the regulatory system.',
        icon: Upload,
        color: 'text-blue-400'
      },
      {
        id: 'extraction',
        title: 'Safety Information Extraction',
        description: 'V•PULSE extracts chemical identifiers, hazard classifications, and handling procedures.',
        icon: FileText,
        color: 'text-emerald-400'
      },
      {
        id: 'validation',
        title: 'Regulatory Compliance Check',
        description: 'System validates against FDA, EMA, and local regulatory requirements for completeness.',
        icon: Shield,
        color: 'text-green-400'
      },
      {
        id: 'system-update',
        title: 'EHS & QMS System Update',
        description: 'Environmental Health & Safety and Quality Management systems are synchronized with new data.',
        icon: Database,
        color: 'text-indigo-400'
      },
      {
        id: 'communication',
        title: 'Team Distribution',
        description: 'Safety officers, production teams, and regulatory affairs receive tailored notifications.',
        icon: Bell,
        color: 'text-yellow-400'
      },
      {
        id: 'exception',
        title: 'Approval Workflow',
        description: 'Regulatory changes requiring approval are routed to compliance officers for digital sign-off.',
        icon: AlertTriangle,
        color: 'text-red-400'
      }
    ]
  },
  'automotive-stock': {
    title: 'Safety Stock Update',
    industry: 'Automotive',
    steps: [
      {
        id: 'trigger',
        title: 'Inventory Alert Trigger',
        description: 'Production system detects critical component levels approaching safety stock thresholds.',
        icon: Zap,
        color: 'text-blue-400'
      },
      {
        id: 'extraction',
        title: 'Production Data Analysis',
        description: 'V•PULSE extracts current inventory levels, production schedules, and supplier lead times.',
        icon: FileText,
        color: 'text-emerald-400'
      },
      {
        id: 'validation',
        title: 'Demand Forecast Validation',
        description: 'System cross-references production plans, seasonal demands, and supplier capacity.',
        icon: CheckCircle,
        color: 'text-green-400'
      },
      {
        id: 'system-update',
        title: 'ERP & MRP System Update',
        description: 'SAP and manufacturing resource planning systems receive updated safety stock parameters.',
        icon: Database,
        color: 'text-indigo-400'
      },
      {
        id: 'communication',
        title: 'Supply Chain Notification',
        description: 'Procurement teams, suppliers, and production managers receive automated purchase recommendations.',
        icon: Bell,
        color: 'text-yellow-400'
      },
      {
        id: 'exception',
        title: 'Critical Review Process',
        description: 'High-value components or supply chain disruptions trigger executive approval workflows.',
        icon: AlertTriangle,
        color: 'text-red-400'
      }
    ]
  },
  'maritime-tug': {
    title: 'Tug Scheduling from Contract Parsing',
    industry: 'Maritime',
    steps: [
      {
        id: 'trigger',
        title: 'Contract Document Arrival',
        description: 'Tugboat service contracts and vessel scheduling requests arrive via email or portal.',
        icon: Mail,
        color: 'text-blue-400'
      },
      {
        id: 'extraction',
        title: 'Service Requirements Extraction',
        description: 'V•PULSE extracts vessel specifications, service times, location coordinates, and special requirements.',
        icon: FileText,
        color: 'text-emerald-400'
      },
      {
        id: 'validation',
        title: 'Resource Availability Check',
        description: 'System validates tugboat availability, crew schedules, and weather conditions.',
        icon: CheckCircle,
        color: 'text-green-400'
      },
      {
        id: 'system-update',
        title: 'Fleet Management Update',
        description: 'Tugboat scheduling system and crew management platforms receive optimized assignments.',
        icon: Truck,
        color: 'text-indigo-400'
      },
      {
        id: 'communication',
        title: 'Service Coordination',
        description: 'Tugboat crews, port control, and vessel captains receive synchronized scheduling updates.',
        icon: Bell,
        color: 'text-yellow-400'
      },
      {
        id: 'exception',
        title: 'Emergency Rescheduling',
        description: 'Weather delays or equipment issues trigger automated rescheduling with client notification.',
        icon: AlertTriangle,
        color: 'text-red-400'
      }
    ]
  }
};

interface WorkflowModalProps {
  useCaseId: string;
  onClose: () => void;
}

const WorkflowModal: React.FC<WorkflowModalProps> = ({ useCaseId, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const workflow = workflowData[useCaseId];

  if (!workflow) return null;

  const nextStep = () => {
    if (currentStep < workflow.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="inline-block px-4 py-2 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-4">
          {workflow.industry}
        </div>
        <h3 className="text-2xl font-bold text-strong mb-2">{workflow.title}</h3>
        <p className="text-readable">Step {currentStep + 1} of {workflow.steps.length}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
          style={{ width: `${((currentStep + 1) / workflow.steps.length) * 100}%` }}
        />
      </div>

      {/* Step Indicators */}
      <div className="flex justify-center space-x-2 mb-6">
        {workflow.steps.map((_, index) => (
          <button
            key={index}
            onClick={() => goToStep(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentStep 
                ? 'bg-primary scale-125' 
                : index < currentStep 
                  ? 'bg-primary/60' 
                  : 'bg-muted-foreground/30'
            }`}
          />
        ))}
      </div>

      {/* Current Step Card */}
      <Card className="impact-card-primary min-h-[300px]">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              {React.createElement(workflow.steps[currentStep].icon, {
                className: `w-8 h-8 ${workflow.steps[currentStep].color}`
              })}
            </div>
          </div>
          <CardTitle className="text-xl font-bold text-strong">
            {workflow.steps[currentStep].title}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-readable text-lg leading-relaxed">
            {workflow.steps[currentStep].description}
          </p>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 0}
          className="flex items-center space-x-2"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </Button>

        <div className="text-center">
          <p className="text-subtle text-sm">
            {currentStep + 1} of {workflow.steps.length}
          </p>
        </div>

        {currentStep < workflow.steps.length - 1 ? (
          <Button
            onClick={nextStep}
            className="flex items-center space-x-2 gradient-bg hover:shadow-lg"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            className="gradient-bg hover:shadow-lg font-semibold"
            onClick={onClose}
          >
            Start Automating This
          </Button>
        )}
      </div>
    </div>
  );
};

export default WorkflowModal;
