
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle, Calendar } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 bg-primary-blue relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white">
              Let's reclaim the time you've lost.
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-black">
              Stop letting manual work steal your team's potential. Start with one task. 
              See the difference. Then transform everything.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary-blue hover:bg-white/90 text-lg px-8 py-6 group font-black shadow-lg">
              <Calendar className="mr-2 h-5 w-5" />
              Start Automating
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 font-black shadow-md">
              <MessageCircle className="mr-2 h-5 w-5" />
              What's the First Task?
            </Button>
          </div>
          
          <div className="pt-8">
            <div className="inline-flex items-center space-x-6 text-white/90 text-sm font-black">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                <span>Free consultation</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                <span>No long-term commitment</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                <span>ROI guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
