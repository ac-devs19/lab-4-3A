import { Card, CardDescription, CardTitle } from "@/components/card";
import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, View } from "react-native";
import { ProductProps } from "..";

export default function Home() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<ProductProps>();

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        "https://dummyjson.com/c/8027-89f1-458f-a333",
      );
      const getProduct = data.find(
        (item: { id: number }) => item.id === Number(id),
      );
      setProduct(getProduct);
    };
    fetchData();
  }, []);

  return (
    <View className="flex-1">
      <Card>
        <CardTitle>{product?.name}</CardTitle>
        <Image
          source={{
            uri: product?.image,
          }}
          className="h-40"
          resizeMode="contain"
        />
        <CardDescription>{product?.description}</CardDescription>
        <CardDescription>{product?.price}</CardDescription>
      </Card>
    </View>
  );
}
