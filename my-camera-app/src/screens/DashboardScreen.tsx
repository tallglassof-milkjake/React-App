import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';
import TaskCard from '../components/TaskCard';
import Config from 'react-native-config';

const tasks = [
  {id: '1', title: 'Task 1'},
  {id: '2', title: 'Task 2'},
];

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Welcome</Text>
      <Text variant="bodySmall">API: {Config.API_URL}</Text>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({item}) => <TaskCard title={item.title} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16},
});
