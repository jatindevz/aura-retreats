import React, { useEffect, useRef, useState } from 'react';
import { Text, StyleSheet, Animated } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../theme/colors';

const NetworkBanner = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(true);
  const translateY = useRef(new Animated.Value(-100)).current;
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isConnected === false) {
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isConnected, translateY]);

  if (isConnected !== false) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }], paddingTop: insets.top || 40 }]}>
      <Text style={styles.text}>No Internet Connection</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.error,
    paddingBottom: 12,
    zIndex: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: Colors.pureWhite,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default NetworkBanner;
