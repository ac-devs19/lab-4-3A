import { Text, TextProps, View, ViewProps } from "react-native";

const Card = ({ className, ...props }: ViewProps) => {
  return <View {...props} className={`bg-white p-4 rounded-md ${className}`} />;
};

const CardTitle = ({ className, ...props }: TextProps) => {
  return <Text {...props} className={`font-semibold text-lg ${className}`} />;
};

const CardDescription = ({ className, ...props }: TextProps) => {
  return <Text {...props} className={`font-medium text-sm ${className}`} />;
};

export { Card, CardDescription, CardTitle };

