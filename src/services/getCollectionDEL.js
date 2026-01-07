import {firestoreDatabase} from "./firestore";

/*
export async function getCollection(collection){
    if (!firestoreDatabase) return [];
    const result=await firestoreDatabase.collection(collection).orderBy("name", "asc").get();
    if (result.empty) return [];

    return result.docs.map(doc=>({...doc.data(),id: doc.id}));
}*/
