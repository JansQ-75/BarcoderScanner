import { useState } from 'react';
import { BarcodeData } from '../types/BarcodeData';

export const useProductFetch = () => {

    const [barcode, setBarcode] = useState<BarcodeData | null>(null)
    const [product, setProduct] = useState<string>('')

    // function to retrieve data from openfoodfacts
    const fetchProduct = async (barcode: string) => { // the scanned barcode is given as a parameter
    const res = await fetch(
      `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
    )
    const json = await res.json() // the search result is saved in json form

    if (json.status === 1) {  // if product is found with the given barcode, product name is returned
      return json.product.product_name
    } else {
      return null
    }
  }

  // function to handle the scanned barcode
  const scanBarcode = async ({data}:{data: string}) => {
    setBarcode({barcode: data}) // scanned barcode is set to statevariable as a string

    const name = await fetchProduct(data) // the product name is searched from world.openfoodfacts.org with the barcode
    if (name) { // if barcode is found at world.openfoodfacts.org, product name is set to statevariable
      setProduct(name)
    } else {
      setProduct('')  // otherwise product name is blank
    }
  }

  return { scanBarcode, product, barcode, setBarcode }

}