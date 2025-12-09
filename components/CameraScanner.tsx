import { StyleSheet } from 'react-native'
import { CameraView } from 'expo-camera'
import React from 'react'
import type { BarcodeData } from '../types/BarcodeData'

type CameraScannerProps = {
    onScan: (event: {data: string}) => void,  // this callback-function is called when barcode has been scanned. Gets event-object as a parameter
    barcode: BarcodeData | null // contains scanned barcode or null
}

const CameraScanner = ({ onScan, barcode }: CameraScannerProps) => {
    const handleScanned = (event: {data: string}) => {  // handles scanner-event and passes it on to onScan -callback-function
        onScan(event)
    }
  return (
    <CameraView 
          style={styles.camera} 
          facing='back'
          barcodeScannerSettings={{
            barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128', 'itf14', 'qr']
          }}
          onBarcodeScanned={barcode ? undefined : handleScanned} />
  )
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
});


export default CameraScanner