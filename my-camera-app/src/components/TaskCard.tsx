import React from 'react';
import {StyleSheet} from 'react-native';
import {Card, Text} from 'react-native-paper';

interface Props {
  title: string;
}

export default function TaskCard({title}: Props) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text>{title}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {marginTop: 8},
});
