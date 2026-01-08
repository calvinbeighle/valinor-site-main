import { Clock, Eye, Focus, Zap, TrendingUp, Target, ArrowRight, CheckCircle, BarChart3 } from "lucide-react";

const ProblemSolution = () => {
  const problemSolutions = [{
    problem: {
      title: "Hidden Time & Energy Costs",
      description: "Repetitive admin tasks silently consume time and energy, reducing capacity for meaningful work.",
      icon: Clock,
      color: "text-red-500",
      bgColor: "bg-red-100"
    },
    solution: {
      title: "Gain Time & Energy",
      description: "Automate repetitive tasks to reduce manual work, reclaim hours, and give teams more capacity and headspace to focus on meaningful, high-impact work.",
      icon: Zap,
      color: "text-green-500",
      bgColor: "bg-green-100"
    }
  }, {
    problem: {
      title: "Automation ROI Blindness",
      description: "It's hard to 1) simulate ROI and 2) track ROI of automating processes, so decision-makers don't prioritize automation.",
      icon: Eye,
      color: "text-orange-500",
      bgColor: "bg-orange-100"
    },
    solution: {
      title: "Simulate & Track ROI",
      description: "Model potential time, cost, and productivity gains from automation before implementation to justify action — and track them live after deployment.",
      icon: TrendingUp,
      color: "text-blue-500",
      bgColor: "bg-blue-100"
    }
  }, {
    problem: {
      title: "Focus Drift",
      description: "Teams spend more time managing work than doing high-impact work, leading to strategic drift.",
      icon: Focus,
      color: "text-purple-500",
      bgColor: "bg-purple-100"
    },
    solution: {
      title: "Redirect Focus",
      description: "Automatically shift attention and energy toward work that creates value, not time-consuming processes.",
      icon: Target,
      color: "text-indigo-500",
      bgColor: "bg-indigo-100"
    }
  }];

  return (
    <div className="min-h-screen ">
      {/* Problem-Solution Cards Section */}
      <div className="py-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            {/* Problem Section Header */}
            <div className="relative">
              <div className="inline-flex items-center px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full mb-6">
                PROBLEM
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold  mb-4 leading-tight">
                Administrative overload drains time and energy.
              </h1>
              <p className="text-lg text-accent/60 leading-relaxed">
                Modern teams waste hours on manual, repetitive tasks — leaving less time for strategic, high-impact work.
              </p>
            </div>

            {/* Solution Section Header */}
            <div className="relative">
              <div className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-full mb-6">
                SOLUTION
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold  mb-4 leading-tight">
                Automation is the fastest solution to higher productivity.
              </h1>
              <p className="text-lg text-accent/60 leading-relaxed">
                Our platform helps you gain back time and energy by streamlining admin work and unlocking true team productivity.
              </p>
            </div>
          </div>

          {/* Problem-Solution Cards */}
          <div className="space-y-6">
            {problemSolutions.map((item, index) => (
              <div key={index} className="grid md:grid-cols-9 gap-4 items-center">
                {/* Problem Card */}
                <div className="md:col-span-4 relative">
                  <div className="absolute -top-3 left-6 z-10 inline-flex items-center px-3 py-1 bg-gray-900 text-white text-xs font-medium rounded-full">
                    PROBLEM
                  </div>
                  <div className="bg-secondary rounded-2xl p-6 shadow-sm border border-primary/60 h-40 flex items-center">
                    <div className="flex items-center gap-4 w-full">
                      <div className={`${item.problem.bgColor} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0`}>
                        <item.problem.icon className={`w-6 h-6 ${item.problem.color}`} />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-lg font-bold  mb-2">
                          {item.problem.title}
                        </h3>
                        
                        <p className="text-xs md:text-sm text-accent/60 leading-relaxed">
                          {item.problem.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="md:col-span-1 flex justify-center">
                  <div className="bg-primary w-10 h-10 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Solution Card */}
                <div className="md:col-span-4 relative">
                  <div className="absolute -top-3 left-6 z-10 inline-flex items-center px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                    SOLUTION
                  </div>
                  <div className=" rounded-2xl p-6 shadow-sm border border-green-700 h-40 flex items-center">
                    <div className="flex items-center gap-4 w-full">
                      <div className={`${item.solution.bgColor} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0`}>
                        <item.solution.icon className={`w-6 h-6 ${item.solution.color}`} />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-lg font-bold  mb-2">
                          {item.solution.title}
                        </h3>
                        
                        <p className="text-xs md:text-sm text-accent/60 leading-relaxed">
                          {item.solution.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolution;
