// Firestore service for database operations
import firestore from '@react-native-firebase/firestore';

class FirestoreService {
  private db = firestore();

  // Add a document to a collection
  async addDocument(collection: string, data: any) {
    try {
      const docRef = await this.db.collection(collection).add(data);
      return docRef.id;
    } catch (error) {
      throw error;
    }
  }

  // Get all documents from a collection
  async getDocuments(collection: string) {
    try {
      const snapshot = await this.db.collection(collection).get();
      return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  // Get a single document by ID
  async getDocument(collection: string, id: string) {
    try {
      const doc = await this.db.collection(collection).doc(id).get();
      return (doc as any).exists ? { id: doc.id, ...(doc as any).data() } : null;
    } catch (error) {
      throw error;
    }
  }

  // Update a document
  async updateDocument(collection: string, id: string, data: any) {
    try {
      await this.db.collection(collection).doc(id).update(data);
    } catch (error) {
      throw error;
    }
  }

  // Delete a document
  async deleteDocument(collection: string, id: string) {
    try {
      await this.db.collection(collection).doc(id).delete();
    } catch (error) {
      throw error;
    }
  }
}

export default new FirestoreService();
