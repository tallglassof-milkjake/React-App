import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Text} from 'react-native-paper';
import {useAppDispatch} from '../hooks';
import {login} from '../store/authSlice';

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const handleLogin = () => dispatch(login());

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Please Log In</Text>
      <Button mode="contained" onPress={handleLogin} style={styles.button}>
        Log In
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  button: {marginTop: 16},
});
