import { create } from 'zustand';
import { ACTIVE_RIDE } from '../utils/dummyData';
export type TripStatus = 'idle'|'searching'|'driver_confirmed'|'in_progress'|'completed'|'cancelled';
interface RideStore {
  tripStatus: TripStatus; selectedRideType: string;
  destination: {name:string;latitude:number;longitude:number}|null;
  activeRide: typeof ACTIVE_RIDE|null; eta: number;
  setDestination:(d:{name:string;latitude:number;longitude:number})=>void;
  setRideType:(t:string)=>void; startSearch:()=>void; confirmDriver:()=>void;
  startTrip:()=>void; completeTrip:()=>void; cancelRide:()=>void; resetRide:()=>void;
}
export const useRideStore = create<RideStore>((set) => ({
  tripStatus: 'idle', selectedRideType: 'solo', destination: null, activeRide: null, eta: 4,
  setDestination:(d)=>set({destination:d}),
  setRideType:(t)=>set({selectedRideType:t}),
  startSearch:   ()=>set({tripStatus:'searching',       activeRide:ACTIVE_RIDE}),
  confirmDriver: ()=>set({tripStatus:'driver_confirmed',eta:4}),
  startTrip:     ()=>set({tripStatus:'in_progress',     eta:18}),
  completeTrip:  ()=>set({tripStatus:'completed'}),
  cancelRide:    ()=>set({tripStatus:'cancelled',activeRide:null}),
  resetRide:     ()=>set({tripStatus:'idle',destination:null,activeRide:null,eta:4}),
}));
