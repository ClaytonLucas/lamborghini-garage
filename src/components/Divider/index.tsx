import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import styles from './styles'

export default function Divider() {
  return (
    <View style={styles.dividerContainer}>
      <View style={styles.divider} />
    </View>
  )
}
