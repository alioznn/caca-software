import { LucideIcon } from 'lucide-react';
import { Feature } from '../lib/validators';

interface FeatureCardProps {
  feature: Feature;
  icon?: LucideIcon;
}

const FeatureCard = ({ feature, icon: Icon }: FeatureCardProps) => {
  return (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center mb-4">
        {Icon && (
          <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
            <Icon className="w-6 h-6 text-primary-600" />
          </div>
        )}
        <h3 className="text-lg font-semibold text-gray-900">
          {feature.title}
        </h3>
      </div>
      <p className="text-gray-600 leading-relaxed">
        {feature.desc}
      </p>
    </div>
  );
};

export default FeatureCard;
