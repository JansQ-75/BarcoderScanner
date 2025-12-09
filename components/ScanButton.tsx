import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'

type ScanButtonProps = {
    onPress: () => void,
    title: string
}

const ScanButton = ( {onPress, title}: ScanButtonProps) => {
  return (
    <View style={styles.buttonContainer}>
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "white" }}>
        {title}
      </Text>
    </TouchableOpacity>
  </View>
  )
}

export default ScanButton

const styles = StyleSheet.create({
    buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
    },
    button: {
        flex: 1,
        alignItems: 'center',
    },
})