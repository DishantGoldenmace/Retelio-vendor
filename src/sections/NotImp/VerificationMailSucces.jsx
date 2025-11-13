import React, { useState, useEffect } from 'react';
import { Check, Mail, Phone, Clock, User, MessageCircle, LogIn, CheckCircle } from 'lucide-react';
import useVerifyMailMutation from './http/useVerifyMailMutation';
import { useNavigate, useParams } from 'react-router';

const VerificationMailSucces = () => {
  const [showAnimation, setShowAnimation] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  

  const userEmail = 'vendor@example.com';
  const userPhone = '+1-234-567-8900';
  const shopName = 'Amazing Shop';
  const navigate = useNavigate()

  useEffect(() => {
    setShowAnimation(true);
    
    const stepTimer = setInterval(() => {
      setCurrentStep(prev => (prev < 2 ? prev + 1 : prev));
    }, 1000);

    return () => clearInterval(stepTimer);
  }, []);


    const {id} = useParams()
  
 
  
    const {mutate } = useVerifyMailMutation()
  
    useEffect(()=>{
      if(id){
        mutate(id)
      }
    },[])

      const verificationMethod = id ? 'email' : 'phone';

  const getVerificationDetails = () => {
    if (verificationMethod === 'phone') {
      return {
        icon: Phone,
        title: 'Phone Verification Complete',
        contact: userPhone,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
      };
    }
    
    return {
      icon: Mail,
      title: 'Email Verification Complete',
      contact: userEmail,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
    };
  };

  const verificationDetails = getVerificationDetails();

  const registrationSteps = [
    {
      label: 'Account Created',
      description: 'Your vendor account has been created successfully',
      icon: User,
      active: currentStep >= 0,
    },
    {
      label: 'Verification Complete',
      description: `${verificationMethod === 'phone' ? 'Phone number' : 'Email address'} verified successfully`,
      icon: verificationDetails.icon,
      active: currentStep >= 1,
    },
    {
      label: 'Admin Review',
      description: 'Pending admin approval for account activation',
      icon: Clock,
      active: currentStep >= 2,
    },
  ];

  return (
    <div className=" w-full  flex items-center justify-center p-4">
      <div 
        className={`w-full min-w-5xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-1000 transform ${
          showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        {/* Header Gradient */}
        <div className="h-2 bg-gradient-to-r from-green-500 to-blue-500"></div>
        
        <div className="p-4 md:p-8 text-center">
          {/* Success Animation */}
          <div className={`relative mb-6 md:mb-8 transition-all duration-1000 ${showAnimation ? 'scale-100' : 'scale-75'}`}>
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto relative">
              <Check className="w-8 h-8 md:w-10 md:h-10 text-white" />
              <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30"></div>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
            Verification Successful! 🎉
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8">
            Welcome to Stockmate
          </p>
          <hr className="border-gray-200 mb-6 md:mb-8" />


          <div className={`mb-6 md:mb-8 transition-all duration-1000 delay-400 ${showAnimation ? 'opacity-100' : 'opacity-0'}`}>
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4 md:mb-6">Registration Progress</h3>
            
            <div className="space-y-3 md:space-y-4">
              {registrationSteps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={index}
                    className={`flex items-center p-3 md:p-4 rounded-xl border-2 transition-all duration-500 ${
                      step.active
                        ? 'bg-green-50 border-green-200 transform scale-105'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                    style={{ transitionDelay: `${index * 200}ms` }}
                  >
                    <div className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center ${
                      step.active ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-500'
                    }`}>
                      <StepIcon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <div className="ml-3 md:ml-4 flex-1 text-left">
                      <h4 className={`font-semibold text-sm md:text-base ${step.active ? 'text-gray-800' : 'text-gray-500'}`}>
                        {step.label}
                      </h4>
                      <p className={`text-xs md:text-sm ${step.active ? 'text-gray-600' : 'text-gray-400'}`}>
                        {step.description}
                      </p>
                    </div>
                    {step.active && (
                      <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-500 flex-shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-200 mb-6 md:mb-8" />

          

          {/* Action Buttons */}
          <div className={`mb-6 md:mb-8 transition-all duration-1000 delay-1000 ${showAnimation ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button 
                onClick={() => navigate('/jwt/sign-in')}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 md:px-6 md:py-3 rounded-xl font-semibold flex items-center justify-center hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 text-sm md:text-base"
              >
                <LogIn className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Go to Login Page
              </button>
              
           
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificationMailSucces;