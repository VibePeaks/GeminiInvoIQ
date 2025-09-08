import React from 'react';
import { View, Text, StyleSheet, Button, TextInput, Alert } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import mockDataService from '../../api/mockDataService';

const UploadSoWScreen: React.FC = () => {
  const [document, setDocument] = React.useState<{ name: string; uri: string } | null>(null);
  const [milestones, setMilestones] = React.useState<string[]>(['']);
  const [dueDates, setDueDates] = React.useState<string[]>(['']);
  const [amounts, setAmounts] = React.useState<string[]>(['']);
  const { user } = useAuth();

  const handleDocumentPick = async () => {
    // Mock file picker for demonstration
    const mockFiles = [
      { name: 'Sample-SoW.pdf', uri: 'file:///sample-sow.pdf' },
      { name: 'Project-Agreement.docx', uri: 'file:///project-agreement.docx' },
      { name: 'Contract-Document.pdf', uri: 'file:///contract-document.pdf' },
    ];

    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    setDocument(randomFile);
    Alert.alert('File Selected', `Selected: ${randomFile.name}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Statement of Work</Text>
      
      <Button title="Select Document (Mock)" onPress={handleDocumentPick} />

      {document && (
        <View style={styles.section}>
          <Text>Selected file: {document.name}</Text>
          
          <Text style={styles.subtitle}>Mock Parsing Results</Text>
          
          {milestones.map((milestone, index) => (
            <View key={index} style={styles.inputGroup}>
              <TextInput
                placeholder={`Milestone #${index + 1} Description`}
                value={milestone}
                onChangeText={(text) => {
                  const newMilestones = [...milestones];
                  newMilestones[index] = text;
                  setMilestones(newMilestones);
                }}
                style={styles.input}
              />
              <TextInput
                placeholder="Due Date (YYYY-MM-DD)"
                value={dueDates[index]}
                onChangeText={(text) => {
                  const newDueDates = [...dueDates];
                  newDueDates[index] = text;
                  setDueDates(newDueDates);
                }}
                style={styles.input}
              />
              <TextInput
                placeholder="Amount"
                value={amounts[index]}
                onChangeText={(text) => {
                  const newAmounts = [...amounts];
                  newAmounts[index] = text;
                  setAmounts(newAmounts);
                }}
                style={styles.input}
                keyboardType="numeric"
              />
            </View>
          ))}

          <Button
            title="Submit SoW"
            onPress={async () => {
              try {
                if (!user || !document) {
                  Alert.alert('Error', 'User not authenticated or document not selected');
                  return;
                }

                const sowData = {
                  clientId: 'temp-client',
                  projectName: 'temp-project',
                  uploadDate: new Date(),
                  milestones: milestones.map((m, i) => ({
                    description: m,
                    dueDate: new Date(dueDates[i]),
                    amount: parseFloat(amounts[i]) || 0
                  })),
                  documentName: document.name,
                  status: 'draft'
                };

                await mockDataService.addDocument('sows', sowData);

                Alert.alert('Success', 'SoW saved successfully!');
                setDocument(null);
                setMilestones(['']);
                setDueDates(['']);
                setAmounts(['']);
              } catch (error) {
                console.error('Error saving SoW:', error);
                Alert.alert('Error', 'Failed to save SoW');
              }
            }}
          />

          <Button
            title="Add Another Milestone"
            onPress={() => {
              setMilestones([...milestones, '']);
              setDueDates([...dueDates, '']);
              setAmounts([...amounts, '']);
            }}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 20,
  },
  section: {
    width: '100%',
    marginTop: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 10,
    color: '#444',
  },
  inputGroup: {
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
});

export default UploadSoWScreen;
