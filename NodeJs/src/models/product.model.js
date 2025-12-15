import { db } from '../config/firebase.js';
import { collection, getDocs, getDoc, doc, addDoc, deleteDoc } from 'firebase/firestore'; 

const productsCollection = collection(db, 'products'); 

const productFormatter = (doc) => {
    return { 
        id: doc.id, 
        ...doc.data() 
    };
};

export const getAllProducts = async () => {
    const snapshot = await getDocs(productsCollection);
    return snapshot.docs.map(productFormatter); 
};

export const getProductById = async (id) => {
    const docRef = doc(db, 'products', id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return productFormatter(docSnap);
    } else {
        return null;
    }
};

export const createProduct = async (productData) => {
    const newDocRef = await addDoc(productsCollection, productData);
    return { id: newDocRef.id, ...productData };
};

export const deleteProduct = async (id) => {
    try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return false;
        }

        await deleteDoc(docRef);
        return true;
    } catch (error) {
        console.error("Error al eliminar:", error);
        return false;
    }
};