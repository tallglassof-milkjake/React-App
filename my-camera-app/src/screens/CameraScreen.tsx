import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Camera, useCameraDevices} from 'react-native-vision-camera';
import {Button} from 'react-native-paper';

export default function CameraScreen() {
  const devices = useCameraDevices();
  const device = devices.back;
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    Camera.requestCameraPermission().then(status => {
      setHasPermission(status === 'authorized');
    });
  }, []);

  if (device == null || !hasPermission) {
    return <View style={styles.center} />;
  }

  return (
    <View style={styles.container}>
      <Camera style={StyleSheet.absoluteFill} device={device} isActive />
      <Button mode="contained" style={styles.captureButton}>
        Capture
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  center: {flex: 1},
  captureButton: {
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
  },
});
