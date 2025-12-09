import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

type ProductInfoProps = {
    barcode: string,
    product: string
}

const ProductInfo = ({barcode, product}: ProductInfoProps) => {
  return (
    <View style={styles.barcodeBox}>
    <Text style={styles.barcodeText}>
      {product || `Barcode: ${barcode}`}
    </Text>
  </View>
  )
}

const styles = StyleSheet.create({

  barcodeBox: {
  position: 'absolute',
  bottom: 140,
  width: '100%',
  alignItems: 'center',
},
barcodeText: {
  fontSize: 22,
  fontWeight: 'bold',
  color: 'white',
  backgroundColor: 'rgba(0,0,0,0.6)',
  padding: 10,
  borderRadius: 8,
},

});


export default ProductInfo