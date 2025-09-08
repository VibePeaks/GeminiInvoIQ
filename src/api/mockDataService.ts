import AsyncStorage from '@react-native-async-storage/async-storage';

interface DocumentData {
  id: string;
  [key: string]: any;
}

class MockDataService {
  private storageKey = '@mockData';

  // Helper to get all data from storage
  private async getAllData(): Promise<Record<string, DocumentData[]>> {
    try {
      const data = await AsyncStorage.getItem(this.storageKey);
      const parsedData = data ? JSON.parse(data) : {};

      // Initialize with mock data if empty
      if (!parsedData.clients || parsedData.clients.length === 0) {
        parsedData.clients = [
          {
            id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1 234 567 8900',
            company: 'ABC Corp',
          },
          {
            id: '2',
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+1 234 567 8901',
            company: 'XYZ Ltd',
          },
        ];
      }

      if (!parsedData.invoices || parsedData.invoices.length === 0) {
        parsedData.invoices = [
          {
            id: '1',
            clientId: '1',
            amount: 1500.00,
            description: 'Web Development Services',
            status: 'pending',
            createdAt: new Date().toISOString(),
          },
        ];
      }

      return parsedData;
    } catch (error) {
      console.error('Error getting data:', error);
      return {};
    }
  }

  // Helper to save all data to storage
  private async saveAllData(data: Record<string, DocumentData[]>): Promise<void> {
    try {
      await AsyncStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
      throw error;
    }
  }

  // Add a document to a collection
  async addDocument(collection: string, data: any): Promise<string> {
    try {
      const allData = await this.getAllData();
      if (!allData[collection]) {
        allData[collection] = [];
      }

      const id = Date.now().toString();
      const doc = { id, ...data };
      allData[collection].push(doc);

      await this.saveAllData(allData);
      return id;
    } catch (error) {
      throw error;
    }
  }

  // Get all documents from a collection
  async getDocuments(collection: string): Promise<DocumentData[]> {
    try {
      const allData = await this.getAllData();
      return allData[collection] || [];
    } catch (error) {
      throw error;
    }
  }

  // Get a single document by ID
  async getDocument(collection: string, id: string): Promise<DocumentData | null> {
    try {
      const documents = await this.getDocuments(collection);
      return documents.find(doc => doc.id === id) || null;
    } catch (error) {
      throw error;
    }
  }

  // Update a document
  async updateDocument(collection: string, id: string, data: any): Promise<void> {
    try {
      const allData = await this.getAllData();
      const collectionData = allData[collection] || [];
      const docIndex = collectionData.findIndex(doc => doc.id === id);

      if (docIndex !== -1) {
        collectionData[docIndex] = { ...collectionData[docIndex], ...data };
        await this.saveAllData(allData);
      } else {
        throw new Error('Document not found');
      }
    } catch (error) {
      throw error;
    }
  }

  // Delete a document
  async deleteDocument(collection: string, id: string): Promise<void> {
    try {
      const allData = await this.getAllData();
      const collectionData = allData[collection] || [];
      allData[collection] = collectionData.filter(doc => doc.id !== id);
      await this.saveAllData(allData);
    } catch (error) {
      throw error;
    }
  }
}

export default new MockDataService();
