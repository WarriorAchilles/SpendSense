import { 
  Apple, 
  Milk, 
  ChefHat, 
  Croissant, 
  ShoppingBasket, 
  Coffee, 
  Snowflake, 
  Heart, 
  Home, 
  Package,
  LucideProps
} from "lucide-react";

interface CategoryIconProps {
  icon: string;
  color: string;
  className?: string;
}

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  "apple-alt": Apple,
  "cheese": Milk,
  "drumstick-bite": ChefHat,
  "bread-slice": Croissant,
  "shopping-basket": ShoppingBasket,
  "coffee": Coffee,
  "snowflake": Snowflake,
  "heart": Heart,
  "home": Home,
  "package": Package,
};

export default function CategoryIcon({ icon, color, className = "w-6 h-6" }: CategoryIconProps) {
  const IconComponent = iconMap[icon] || Package;

  return (
    <div 
      className={`${className} rounded-lg flex items-center justify-center`}
      style={{ backgroundColor: `${color}33` }}
    >
      <IconComponent 
        className="w-4 h-4" 
        style={{ color }} 
      />
    </div>
  );
}
