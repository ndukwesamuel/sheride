import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen              from '../screens/rider/HomeScreen';
import SearchScreen            from '../screens/rider/SearchScreen';
import ChooseRideScreen        from '../screens/rider/ChooseRideScreen';
import ConfirmBookingScreen    from '../screens/rider/ConfirmBookingScreen';
import MatchingScreen          from '../screens/rider/MatchingScreen';
import DriverConfirmedScreen   from '../screens/rider/DriverConfirmedScreen';
import TripInProgressScreen    from '../screens/rider/TripInProgressScreen';
import TripCompletedScreen     from '../screens/rider/TripCompletedScreen';
import SOSScreen               from '../screens/rider/SOSScreen';
import RideHistoryScreen       from '../screens/rider/RideHistoryScreen';
import WalletScreen            from '../screens/rider/WalletScreen';
import AddMoneyScreen          from '../screens/rider/AddMoneyScreen';
import ProfileScreen           from '../screens/rider/ProfileScreen';
import EditProfileScreen       from '../screens/rider/EditProfileScreen';
import EmergencyContactsScreen from '../screens/rider/EmergencyContactsScreen';
import NotificationsScreen     from '../screens/rider/NotificationsScreen';
import HelpSupportScreen       from '../screens/rider/HelpSupportScreen';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain"        component={HomeScreen}            />
      <Stack.Screen name="Search"          component={SearchScreen}          />
      <Stack.Screen name="ChooseRide"      component={ChooseRideScreen}      />
      <Stack.Screen name="ConfirmBooking"  component={ConfirmBookingScreen}  />
      <Stack.Screen name="Matching"        component={MatchingScreen}        />
      <Stack.Screen name="DriverConfirmed" component={DriverConfirmedScreen} />
      <Stack.Screen name="TripInProgress"  component={TripInProgressScreen}  />
      <Stack.Screen name="TripCompleted"   component={TripCompletedScreen}   />
      <Stack.Screen name="SOS"             component={SOSScreen}             />
    </Stack.Navigator>
  );
}
function RidesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RideHistory" component={RideHistoryScreen} />
    </Stack.Navigator>
  );
}
function WalletStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WalletMain" component={WalletScreen}   />
      <Stack.Screen name="AddMoney"   component={AddMoneyScreen} />
    </Stack.Navigator>
  );
}
function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain"       component={ProfileScreen}           />
      <Stack.Screen name="EditProfile"       component={EditProfileScreen}       />
      <Stack.Screen name="EmergencyContacts" component={EmergencyContactsScreen} />
      <Stack.Screen name="Notifications"     component={NotificationsScreen}     />
      <Stack.Screen name="HelpSupport"       component={HelpSupportScreen}       />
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
export default function RiderNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: s.bar, tabBarShowLabel: false }}>
      <Tab.Screen name="Home"    component={HomeStack}    options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Home"    focused={focused} /> }} />
      <Tab.Screen name="Rides"   component={RidesStack}   options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🕐" label="Rides"   focused={focused} /> }} />
      <Tab.Screen name="Wallet"  component={WalletStack}  options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="💳" label="Wallet"  focused={focused} /> }} />
      <Tab.Screen name="Profile" component={ProfileStack} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" label="Profile" focused={focused} /> }} />
    </Tab.Navigator>
  );
}
const s = StyleSheet.create({
  bar:   { backgroundColor:'#fff', borderTopWidth:1, borderTopColor:'rgba(0,0,0,0.06)', height:72, paddingBottom:10, paddingTop:4 },
  item:  { alignItems:'center', gap:3 },
  wrap:  { width:36, height:36, borderRadius:11, alignItems:'center', justifyContent:'center' },
  active:{ backgroundColor:'rgba(192,84,122,0.1)' },
  emoji: { fontSize:18 },
  lbl:   { fontSize:9, fontWeight:'600', color:'#C0A0B0' },
  lblOn: { color:'#C0547A' },
});
