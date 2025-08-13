import React from 'react';
import {useAppSelector} from '../hooks';
import AuthStack from './AuthStack';
import AppTabs from './AppTabs';

export default function RootNavigator() {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  return isAuthenticated ? <AppTabs /> : <AuthStack />;
}
