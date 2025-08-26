import { Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './styles';
import {AntDesign} from "@expo/vector-icons";
export default function BuyButton() {
  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.button}>
            <AntDesign name="shoppingcart" size={24} color="white" style={styles.icon} />
            <Text style={styles.buttonText}>Buy Now</Text>
        </TouchableOpacity>
    </View>
  )
}

