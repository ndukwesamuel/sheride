import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DriverHomeScreen         from '../screens/driver/DriverHomeScreen';
import IncomingRequestScreen    from '../screens/driver/IncomingRequestScreen';
import NavigateToRiderScreen    from '../screens/driver/NavigateToRiderScreen';
import DriverTripProgressScreen from '../screens/driver/DriverTripProgressScreen';
import TripSummaryScreen        from '../screens/driver/TripSummaryScreen';
import EarningsScreen           from '../screens/driver/EarningsScreen';
import DriverProfileScreen      from '../screens/driver/DriverProfileScreen';
import VehicleDocsScreen        from '../screens/driver/VehicleDocsScreen';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
function DriverHomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DriverHomeMain"     component={DriverHomeScreen}         />
      <Stack.Screen name="IncomingRequest"    component={IncomingRequestScreen}    />
      <Stack.Screen name="NavigateToRider"    component={NavigateToRiderScreen}    />
      <Stack.Screen name="DriverTripProgress" component={DriverTripProgressScreen} />
      <Stack.Screen name="TripSummary"        component={TripSummaryScreen}        />
    </Stack.Navigator>
  );
}
function EarningsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EarningsMain" component={EarningsScreen} />
    </Stack.Navigator>
  );
}
function DriverProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DriverProfileMain" component={DriverProfileScreen} />
      <Stack.Screen name="VehicleDocs"       component={VehicleDocsScreen}   />
    </Stack.Navigator>
  );
}
function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={s.item}>
      <View style={[s.wrap, focused && s.active]}><Text style={s.emoji}>{emoji}</Text></View>
      <Text style={[s.lbl, focused && s.lblOn]}>{label}</Text>
    </View>
  );
}
export default function DriverNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: s.bar, tabBarShowLabel: false }}>
      <Tab.Screen name="DriverHome"    component={DriverHomeStack}    options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🗺️" label="Home"     focused={focused} /> }} />
      <Tab.Screen name="Earnings"      component={EarningsStack}      options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="💰" label="Earnings" focused={focused} /> }} />
      <Tab.Screen name="DriverProfile" component={DriverProfileStack} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" label="Profile"  focused={focused} /> }} />
    </Tab.Navigator>
  );
}
const s = StyleSheet.create({
  bar:   { backgroundColor:'#fff', borderTopWidth:1, borderTopColor:'rgba(0,0,0,0.06)', height:72, paddingBottom:10, paddingTop:4 },
  item:  { alignItems:'center', gap:3 },
  wrap:  { width:36, height:36, borderRadius:11, alignItems:'center', justifyContent:'center' },
  active:{ backgroundColor:'rgba(124,63,160,0.1)' },
  emoji: { fontSize:18 },
  lbl:   { fontSize:9, fontWeight:'600', color:'#C0A0B0' },
  lblOn: { color:'#7C3FA0' },
});
