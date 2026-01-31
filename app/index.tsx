import { Card, CardDescription, CardTitle } from "@/components/card";
import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, TouchableOpacity, View } from "react-native";

export type ProductProps = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
};

export default function Index() {
  const [products, setProducts] = useState<ProductProps[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        "https://dummyjson.com/c/8027-89f1-458f-a333",
      );
      setProducts(data);
    };
    fetchData();
  }, []);

  return (
    <View className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="gap-4 p-4">
          {products.map((product) => (
            <TouchableOpacity
              activeOpacity={0.7}
              key={product.id}
              onPress={() =>
                router.navigate({
                  pathname: "/home",
                  params: { id: product.id },
                })
              }
            >
              <Card>
                <CardTitle>{product.name}</CardTitle>
                <Image
                  source={{
                    uri: product.image,
                  }}
                  className="h-40"
                  resizeMode="contain"
                />
                <CardDescription>{product.description}</CardDescription>
                <CardDescription>{product.price}</CardDescription>
              </Card>
            </TouchableOpacity>
          ))}
          {/* {products.map((product) => (
            <View key={product.id} className="bg-white p-4 rounded-md">
              <Text>{product.name}</Text>
              <Image
                source={{
                  uri: product.image,
                }}
                className="h-40"
                resizeMode="contain"
              />
              <Text>{product.description}</Text>
              <Text>{product.price}</Text>
            </View>
          ))} */}
        </View>
      </ScrollView>
    </View>
  );
}
