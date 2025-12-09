import { useCameraPermissions } from 'expo-camera';
import { Button, StyleSheet, Text, View } from 'react-native';
import ScanButton from './components/ScanButton';
import ProductInfo from './components/ProductInfo';
import CameraScanner from './components/CameraScanner';
import { useProductFetch } from './hooks/useProductFetch';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const { scanBarcode, product, barcode, setBarcode } = useProductFetch()

  if (!permission) {
    return <Text>Loading camera permissions...</Text>
  }

  // This is displayed if permission is denied
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraScanner onScan={scanBarcode} barcode={barcode}/>
      { barcode && (
        <ProductInfo barcode={barcode.barcode} product={product}/>
      )}
      <ScanButton onPress={() => setBarcode(null)} title='New Scan'/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  }
});
