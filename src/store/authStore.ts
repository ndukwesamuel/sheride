import { create } from 'zustand';
import { RIDER, DRIVER } from '../utils/dummyData';
type UserMode = 'rider' | 'driver' | null;
interface AuthState {
  isLoggedIn: boolean; userMode: UserMode;
  rider: typeof RIDER | null; driver: typeof DRIVER | null;
  loginAsRider: () => void; loginAsDriver: () => void; logout: () => void;
}
export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false, userMode: null, rider: null, driver: null,
  loginAsRider:  () => set({ isLoggedIn: true,  userMode: 'rider',  rider: RIDER,  driver: null   }),
  loginAsDriver: () => set({ isLoggedIn: true,  userMode: 'driver', rider: null,   driver: DRIVER }),
  logout:        () => set({ isLoggedIn: false, userMode: null,     rider: null,   driver: null   }),
}));
