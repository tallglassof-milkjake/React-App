import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Text} from 'react-native-paper';
import {useAppDispatch} from '../hooks';
import {logout} from '../store/authSlice';

export default function SettingsScreen() {
  const dispatch = useAppDispatch();
  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Settings</Text>
      <Button
        mode="contained"
        onPress={() => dispatch(logout())}
        style={styles.button}>
        Logout
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  button: {marginTop: 16},
});
